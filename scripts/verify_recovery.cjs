const { chromium } = require("playwright");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({channel:"chrome", headless:true});
  try {
    const page = await browser.newPage();
    await page.route("**/*", route => {
      const path = new URL(route.request().url()).pathname;
      if (path === "/") return route.fulfill({path:"static/index.html"});
      if (path.endsWith(".js")) return route.fulfill({path:path.slice(1)});
      return route.fulfill({json:[]});
    });
    await page.goto("http://127.0.0.1:8767/");
    const result = await page.evaluate(async () => {
      const a = {sid:"a",token:"1"}, b = {sid:"b",token:"2"};
      session = {id:"b"};
      await db("put",a);
      await db("put",b);
      await db("delete",a);
      if ((await db("get")).sid !== "b") throw Error("lost pending recording");
      await db("delete",b);
      window.MediaRecorder = class {
        static isTypeSupported(){return true}
        start(){
          this.state="inactive";
          this.ondataavailable({data:new Blob(["answer"])});
          this.onstop();
        }
      };
      stream={active:true};
      session={id:"a",cursor:0,questions:[{id:"q"}],setup:{mode:"exam"},deadline:null};
      beginRecording();
      let uploads=0,finishes=0;
      window.fetch=async(url,options)=>{
        if(options.body.size!==6)throw Error("missing audio");
        uploads++;
        return {ok:true,json:async()=>session};
      };
      api=async()=>{if(++finishes===1)throw Error("offline");return session};
      advance=async()=>{phase="done"};
      await saveAnswer(false,true);
      await uploadPending();
      return {uploads,finishes,phase};
    });
    assert.deepEqual(result,{uploads:1,finishes:2,phase:"done"});
    console.log(result);
  } finally { await browser.close(); }
})();
