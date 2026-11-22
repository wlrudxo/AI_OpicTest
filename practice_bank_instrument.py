"""Original practice sets for the instrument/gym/yoga survey combination.

No particular instrument or employment is assumed.
These are practice questions, not official or recalled exam questions.
"""
from practice_bank import block, assemble_questions

BANK_VERSION = 'instrument-v4'
REQUIRED_TOPICS = frozenset({
    'yoga', 'shows', 'concerts', 'park', 'instrument', 'jogging',
    'walking', 'gym', 'vacation', 'travel', 'travel_abroad',
})

SETS = [
    [
        block('instrument', '악기 연주', 'survey', """
T02|You indicated in the survey that you play a musical instrument. What instrument do you play? What does it look like, and what does it sound like? Describe it in as much detail as possible.
T03|Tell me about your practice routine. When and where do you usually play your instrument? How long do you practice, and what do you usually play? Give me as many details as you can.
T06|How did you first become interested in playing an instrument? Who taught you, and what was difficult at the beginning? Tell me how you learned to play it in detail.
"""),
        block('home', '집', 'common', """
T02|Tell me about your home. How many rooms are there, and what does each room look like? Which room is your favorite? Describe your home in as much detail as possible.
T03|Tell me about the things you do at home on a typical day. What do you do in the morning and in the evening? Who does the housework? Describe your routine in detail.
T08|Tell me about a problem you once had at home. For example, something broke or stopped working. What exactly happened, and how did you solve it? Tell me the whole story from beginning to end.
"""),
        block('yoga', '요가', 'survey', """
T02|You indicated in the survey that you do yoga. Where do you usually do yoga? What does the place look like, and what do you need there? Describe it in as much detail as possible.
T09|How has your yoga practice changed since you first started? What was difficult for you at the beginning, and what can you do now? Explain the changes in detail.
T07|Tell me about a memorable experience you had while doing yoga. Maybe something funny or unexpected happened. When was it, and what exactly happened? Tell me the whole story from beginning to end.
"""),
        block('concerts', '콘서트 예매', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You and a friend want to go to a concert next month. Call the ticket office and ask three or four questions about the concert and the tickets.
T12|I'm sorry, but there is a problem I need you to resolve. You bought two concert tickets, but your friend just told you that they cannot go on that day. Call the ticket office, explain the situation, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever had to change your plans because of someone else? What were the plans, and what did you do about it? Tell me the story from beginning to end.
"""),
        block('free_time', '여가 생활', 'common', """
T09|Let's talk about free time. What do people in your country do in their free time these days? How is that different from what people did when you were growing up? Explain the changes in detail.
T13|What issues do people in your country talk about when it comes to free time? For example, some people say they are too busy to rest. Tell me about one issue and explain why people care about it.
"""),
    ],
    [
        block('weather', '날씨', 'common', """
T02|Tell me about the weather in your country. How many seasons are there, and what is each season like? Describe the weather in as much detail as possible.
T09|How has the weather in your country changed over the years? What was the weather like when you were a child, and what is it like now? Explain the differences in detail.
T08|Tell me about a time when the weather caused a problem for you. When was it, and what was the weather like? What did you do about it? Tell me everything that happened from beginning to end.
"""),
        block('gym', '헬스', 'survey', """
T02|You indicated in the survey that you go to a gym. Tell me about the gym you go to. Where is it, and what kind of equipment does it have? Describe it in as much detail as possible.
T04|Tell me what you do when you work out at the gym. What do you do first, and what do you do after that? Describe your workout step by step from start to finish.
T06|Tell me about the first time you went to a gym. Why did you decide to go, and who helped you? What do you remember about that day? Give me as many details as you can.
"""),
        block('travel', '국내 여행', 'survey', """
T02|You indicated in the survey that you take trips within your country. Tell me about one place you like to travel to. What is the scenery like, and what can people do there? Describe it in as much detail as possible.
T04|Tell me how you prepare for a trip. How do you choose where to stay, and what do you pack? Describe the steps you take before you leave in order.
T07|Tell me about a memorable trip you took in your country. Where did you go, and who went with you? What happened there? Tell me the whole story from beginning to end.
"""),
        block('instrument', '악기 대여', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You want to try a new instrument before you buy one. Call a music store that rents instruments and ask three or four questions about renting one.
T12|I'm sorry, but there is a problem I need you to resolve. You rented an instrument, but when you got home, you found that an important part was missing. Call the store, explain the problem, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever bought or rented something that had a problem? What was wrong with it, and how did you deal with it? Tell me the story from beginning to end.
"""),
        block('health', '건강', 'common', """
T09|Let's talk about health. What do people in your country do to stay healthy these days? How is that different from what people did in the past? Compare the two in detail.
T13|What health issues do people in your country talk about these days? Choose one issue. Explain what causes it, how it affects people, and what people are doing about it.
"""),
    ],
    [
        block('shows', '공연', 'survey', """
T02|You indicated in the survey that you enjoy watching performances. What kinds of performances do you like to see? Tell me about a theater you have been to and describe what it looks like in as much detail as possible.
T03|Tell me what you usually do when you go to see a performance. How do you get your tickets, and who do you go with? What do you do before and after the show? Tell me in detail.
T07|Tell me about the most memorable performance you have ever seen. When and where was it? What happened on stage, and how did the audience react? Tell me everything from beginning to end.
"""),
        block('walking', '걷기', 'survey', """
T02|You indicated in the survey that you like to take walks. Where do you usually walk? Describe the place and the things you see along the way in as much detail as possible.
T03|Tell me about your walking routine. When and how often do you take walks? Who do you walk with, and what do you do while you walk? Give me as many details as you can.
T05|Tell me about the last time you took a walk. When was it, and where did you go? What did you see or do along the way? Describe that walk from beginning to end.
"""),
        block('transport', '교통', 'common', """
T02|Tell me about public transportation in your city. What kinds of transportation do people use the most? What are the buses and subways like? Describe them in as much detail as possible.
T10|Compare two kinds of transportation you often use, such as the bus and the subway. How are they different in speed, cost, and comfort? Explain which one you use more and why.
T08|Tell me about a time you had a problem while using public transportation. Maybe you took the wrong bus or missed a train. What happened, and how did you solve it? Tell me the whole story.
"""),
        block('travel', '호텔 예약', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You are planning a weekend trip and want to stay at a hotel. Call the hotel and ask three or four questions before you make a reservation.
T12|I'm sorry, but there is a problem I need you to resolve. You arrived at the hotel, but the room is very different from the one you reserved. Talk to the person at the front desk, explain the problem, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever had a problem at a hotel or another place where you stayed? What was the problem, and how was it solved? Tell me everything in detail.
"""),
        block('music', '음악', 'common', """
T10|Let's talk about music. What kinds of music do young people in your country listen to? How is it different from the music older people enjoy? Compare the two in detail.
T13|How has the way people listen to music changed in your country? For example, many people now use their phones instead of CDs. Tell me about one change and explain how it affects people.
"""),
    ],
    [
        block('concerts', '콘서트', 'survey', """
T02|You indicated in the survey that you go to concerts. What kinds of concerts do you like to go to? Tell me about a singer or a band you like and explain what you like about their music in detail.
T06|How did you first become interested in concerts? Was there a person or a singer who made you want to go? How has your interest changed since then? Tell me about it in detail.
T07|Tell me about the most memorable concert you have been to. Who performed, and where was it? What happened during the concert? Tell me the whole story from beginning to end.
"""),
        block('shopping', '쇼핑', 'common', """
T02|Tell me about a store or a shopping center you often go to. Where is it, and what does it sell? Describe what it looks like in as much detail as possible.
T03|Tell me about your shopping habits. When and how often do you go shopping? What do you usually buy, and who do you go with? Give me as many details as you can.
T08|Tell me about a time you had a problem with something you bought. What was wrong with it, and what did you do about it? Tell me the whole story from beginning to end.
"""),
        block('vacation', '집에서 보내는 휴가', 'survey', """
T02|You indicated in the survey that you stay at home during your vacations. Tell me about the things you like to do at home when you have time off. Why do you enjoy them? Give me as many details as possible.
T05|Tell me about your last vacation at home. What did you do on each day, and who did you see? Describe it from the first day to the last in detail.
T09|How are your vacations at home now different from the ones you had when you were younger? What did you do back then, and what do you do now? Explain the differences in detail.
"""),
        block('gym', '헬스장 등록', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You want to join a new gym near your home. Call the gym and ask three or four questions about the membership and the facilities.
T12|I'm sorry, but there is a problem I need you to resolve. You paid for a one-month membership, but the gym says it will be closed for repairs for two weeks. Call the manager, explain the problem, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever paid for a service that you could not use as you expected? What happened, and how did you deal with it? Tell me the story in as much detail as possible.
"""),
        block('travel_abroad', '해외여행 변화', 'survey', """
T09|Let's talk about traveling abroad. How has overseas travel changed in your country over the years? Compare how people traveled abroad in the past with how they travel today.
T13|What concerns do people in your country have about traveling abroad these days? For example, some people worry about prices or safety. Tell me about one concern and explain why it matters.
"""),
    ],
    [
        block('appointments', '약속', 'common', """
T03|Tell me about the appointments you usually make. Who do you make plans with, and where do you usually meet? Explain how you decide on the time and place in detail.
T05|Tell me about the last time you met someone you had made plans with. Who was it, and where did you meet? Describe what you did together from beginning to end.
T08|Tell me about a time you had to cancel or change an appointment. What was the reason, and how did the other person react? Tell me the whole story from beginning to end.
"""),
        block('park', '공원', 'survey', """
T02|You indicated in the survey that you go to parks. Tell me about a park you often visit. Where is it, and what can you see there? Describe it in as much detail as possible.
T05|Tell me about the last time you went to a park. When was it, and who did you go with? Describe everything you did there from the moment you arrived until you left.
T07|Tell me about a memorable experience you had at a park. Maybe something surprising or interesting happened. When was it, and who were you with? Tell me the whole story from beginning to end.
"""),
        block('instrument', '악기 연주', 'survey', """
T02|You indicated in the survey that you play a musical instrument. Tell me about the place where you usually play it. What does the room look like, and what is in it? Describe it in as much detail as possible.
T05|Tell me about the last time you played your instrument. When and where was it? What did you play, and how did it go? Describe it from beginning to end.
T08|Tell me about a time you had difficulty with your instrument. Maybe it was broken, or a piece of music was too hard to play. What happened, and how did you deal with it? Tell me everything.
"""),
        block('yoga', '요가 수업', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You want to take a yoga class at a new studio near your home. Call the studio and ask three or four questions about the classes.
T12|I'm sorry, but there is a problem I need you to resolve. You signed up for a yoga class, but you just found out that you have a family event at the same time. Call the studio, explain your situation, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever had to miss or reschedule a class or a lesson? What was the reason, and what did you do about it? Tell me the story in detail.
"""),
        block('internet', '인터넷', 'common', """
T09|Let's talk about the internet. What do people in your country use the internet for these days? How is that different from the way people used it when you were a child? Explain the changes in detail.
T14|Some people worry that people spend too much time on their phones and the internet. What do people in your country say about this issue? Tell me what you think and give reasons for your opinion.
"""),
    ],
    [
        block('travel_abroad', '해외여행', 'survey', """
T02|You indicated in the survey that you travel abroad. Tell me about a foreign country or city you have been to. What were the streets and buildings like? What were the people like? Describe it in as much detail as possible.
T04|Tell me what you usually do when you arrive in another country. How do you get from the airport to your hotel, and what do you do on the first day? Describe it step by step.
T08|Tell me about a time you had a problem during a trip abroad. Maybe you lost something, or there was a misunderstanding. What happened, and how did you deal with it? Tell me the whole story from beginning to end.
"""),
        block('jogging', '조깅', 'survey', """
T02|You indicated in the survey that you go jogging. Tell me about the place where you usually jog. What is the path like, and what is around it? Describe it in as much detail as possible.
T03|Tell me about your jogging routine. When and how often do you jog, and how far do you go? What do you wear, and what do you bring? Give me as many details as you can.
T07|Tell me about a memorable experience you had while jogging. When and where was it? What happened, and why do you still remember it? Tell me the whole story from beginning to end.
"""),
        block('technology', '생활 속 기기', 'common', """
T02|Tell me about a piece of technology you use every day, such as a phone or a computer. What does it look like, and what do you use it for? Describe it in as much detail as possible.
T09|Think about the technology you used when you were a child. What was it like, and what could you do with it? Compare it with the technology you use now and explain the biggest differences.
T08|Tell me about a time a device stopped working when you really needed it. What were you doing at that time, and how did you solve the problem? Tell me everything from beginning to end.
"""),
        block('shows', '공연 예매', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. A theater near your home has several performances next month. Call the box office and ask three or four questions to choose one to see with a friend.
T12|I'm sorry, but there is a problem I need you to resolve. You booked the tickets, but the theater says the performance has been canceled. Call your friend, explain what happened, and suggest two or three alternatives.
T08|That's the end of the situation. Has an event you were looking forward to ever been canceled? What was it, and what did you do instead? Tell me the story from beginning to end.
"""),
        block('housing', '주거 변화', 'common', """
T09|Let's talk about housing. What kinds of homes do people in your country live in these days? How are they different from the homes people lived in when you were a child? Describe the changes in detail.
T13|Tell me about a housing problem that people in your country talk about these days. What is the problem, and what caused it? Explain how it affects people's lives in detail.
"""),
    ],
    [
        block('yoga', '요가', 'survey', """
T02|You indicated in the survey that you do yoga. What do you wear, and what do you use when you do yoga? Describe your yoga clothes and equipment in as much detail as possible.
T03|Tell me about your yoga routine. When and how often do you do yoga, and how long does it take? What do you do before you start and after you finish? Give me as many details as you can.
T06|How did you first start doing yoga? What made you interested in it, and who did you learn from? Tell me about your first yoga experience in detail.
"""),
        block('neighborhood', '동네', 'common', """
T02|Tell me about your neighborhood. What kinds of buildings and places are there? Which places do you go to most often? Describe your neighborhood in as much detail as possible.
T09|Tell me how your neighborhood has changed over the years. What was it like when you first moved there, and what is it like now? Explain the changes in detail.
T07|Tell me about a memorable event that happened in your neighborhood. When was it, and who was there? What happened? Tell me the whole story from beginning to end.
"""),
        block('gym', '헬스', 'survey', """
T02|You indicated in the survey that you go to a gym. What kinds of exercise do you do there? Which machines or equipment do you use? Tell me in as much detail as possible.
T09|How has the way you exercise changed since you first started going to a gym? What did you do at first, and what do you do now? Explain the changes in detail.
T07|Tell me about a memorable experience you had at a gym. Maybe you met someone, or something unexpected happened. When was it, and what happened? Tell me the story from beginning to end.
"""),
        block('park', '공원 소풍', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. A friend invited you to a picnic at a park you have never been to. Call your friend and ask three or four questions about the park and the picnic.
T12|I'm sorry, but there is a problem I need you to resolve. On the day of the picnic, you find out that it is going to rain heavily all afternoon. Call your friend, explain the situation, and suggest two or three alternatives.
T08|That's the end of the situation. Have you ever had to change an outdoor plan because of bad weather? What had you planned, and what did you do instead? Tell me the story from beginning to end.
"""),
        block('food', '음식과 식습관', 'common', """
T09|Let's talk about food. How have eating habits in your country changed over the years? Compare what people ate and how they ate in the past with what people do today.
T13|What do people in your country say about food these days? For example, many people order delivery food instead of cooking. Tell me about one change or concern and explain what you think about it.
"""),
    ],
    [
        block('recycling', '재활용', 'common', """
T04|Tell me how recycling works in your country. What kinds of things do people recycle, and where do they take them? Describe the steps in as much detail as possible.
T09|How is recycling today different from when you were a child? What did people do with their trash back then, and what do they do now? Explain the changes in detail.
T08|Tell me about a time you had a problem with recycling or throwing something away. Maybe you did not know how to throw away a large item. What happened, and how did you solve it? Tell me everything.
"""),
        block('shows', '공연', 'survey', """
T02|You indicated in the survey that you enjoy watching performances. Tell me about a performer or a group you like to see on stage. What kind of performance do they give, and what is special about them? Describe them in detail.
T05|Tell me about the most recent performance you saw. Where was it, and who were you with? Tell me everything you did that day from beginning to end.
T06|Tell me about the first performance you ever saw. How old were you, and who took you there? What do you remember about it? Give me as many details as you can.
"""),
        block('travel', '국내 여행', 'survey', """
T02|You indicated in the survey that you take trips within your country. Which cities or areas do people in your country like to visit? Choose one place and describe what it looks like and what people can do there in detail.
T05|Tell me about the last trip you took in your country. Where did you go, and how did you get there? Describe what you did from the first day to the last.
T08|Tell me about a time something unexpected happened during a trip in your country. What happened, and how did you deal with it? Tell me the whole story from beginning to end.
"""),
        block('instrument', '연습실 예약', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You want to book a room at a music practice studio for this weekend. Call the studio and ask three or four questions about the rooms and the prices.
T12|I'm sorry, but there is a problem I need you to resolve. You arrived at the studio, but the room you booked was given to someone else. Talk to the person at the front desk, explain the situation, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever had a problem with a reservation? What was the problem, and how was it solved? Tell me the story from beginning to end.
"""),
        block('park', '공원과 공공장소', 'survey', """
T09|Let's talk about parks in your country. How are parks today different from the parks you went to when you were a child? Compare what they looked like and what people did there.
T13|What problems do people talk about at parks or other public places these days? For example, some people complain about noise or trash. Tell me about one problem and explain why it matters.
"""),
    ],
    [
        block('concerts', '콘서트', 'survey', """
T02|You indicated in the survey that you go to concerts. Tell me about a concert hall or another place where you have seen a concert. What does it look like inside and outside? Describe it in as much detail as possible.
T04|Tell me what you do on the day of a concert. How do you get ready, and how do you get there? Describe everything you do before, during, and after the concert in order.
T05|Tell me about the last concert you went to. Who performed, and who did you go with? What was the best part? Describe that day from beginning to end.
"""),
        block('vacation', '집에서 보내는 휴가', 'survey', """
T02|You indicated in the survey that you stay at home during your vacations. Who do you like to see and spend time with on those days? Tell me about these people and what you do together in detail.
T03|Tell me about a typical day of your vacation at home. What do you do in the morning, in the afternoon, and in the evening? Give me as many details as you can.
T07|Tell me about a memorable vacation you spent at home. When was it, and what did you do? What made it so special? Tell me the whole story from beginning to end.
"""),
        block('restaurants', '식당과 외식', 'common', """
T02|Tell me about your favorite restaurant. Where is it, and what is on the menu? Describe the place and the food in as much detail as possible.
T05|Tell me about the last time you ate at a restaurant. Where did you go, and who were you with? What did you order? Describe that meal from beginning to end.
T07|Tell me about a memorable experience you had at a restaurant. Maybe it was a special day, or the food or the service surprised you. What happened? Tell me everything in detail.
"""),
        block('travel_abroad', '해외여행 투어', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You are visiting another country and want to join a one-day city tour. Call the tour company and ask three or four questions before you book.
T12|I'm sorry, but there is a problem I need you to resolve. You booked the tour, but on the morning of the tour, you woke up late and missed the bus. Call the tour company, explain your situation, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever missed something important while traveling, such as a bus, a train, or a flight? What happened, and what did you do? Tell me the story from beginning to end.
"""),
        block('fashion', '패션', 'common', """
T09|Let's talk about fashion. What kinds of clothes do people in your country wear these days? How is that different from what people wore when you were a child? Describe the changes in detail.
T13|How has the way people shop for clothes changed in your country? For example, many people buy clothes online now. Tell me about one change and explain how it affects shoppers and stores.
"""),
    ],
    [
        block('walking', '걷기', 'survey', """
T02|You indicated in the survey that you like to take walks. Tell me about your favorite place to walk. What is the path like, and what do you see and hear there? Describe it in as much detail as possible.
T06|When did you start taking walks? Why did you start, and who did you walk with at first? Tell me how your walks have changed since then in detail.
T07|Tell me about a memorable experience you had while taking a walk. Maybe you saw something interesting or met someone. When was it, and what happened? Tell me the whole story from beginning to end.
"""),
        block('family_friends', '가족과 친구', 'common', """
T02|Tell me about a family member or a friend you are close to. What does this person look like, and what is his or her personality like? Describe this person in as much detail as possible.
T03|Tell me what you usually do when you spend time with your family or friends. Where do you go, and what do you talk about? Give me as many details as you can.
T07|Tell me about a memorable day you spent with your family or a friend. When was it, and what did you do together? Why was it special? Tell me the whole story from beginning to end.
"""),
        block('travel_abroad', '해외여행', 'survey', """
T02|You indicated in the survey that you travel abroad. Which countries do people in your country like to visit? Tell me about one of those places and describe what it is like in as much detail as possible.
T06|Tell me about the first time you traveled to another country. How old were you, and where did you go? What surprised you there? Tell me about that trip in detail.
T07|Tell me about the most memorable trip abroad you have taken. Where did you go, and what did you do there? What made it unforgettable? Tell me the whole story from beginning to end.
"""),
        block('jogging', '운동화 구매', 'survey', """
T11|I'd like to give you a situation and ask you to act it out. You want to buy a new pair of running shoes. Call a sports store and ask three or four questions about the shoes you want.
T12|I'm sorry, but there is a problem I need you to resolve. The running shoes you ordered have arrived, but they are the wrong size and the wrong color. Call the store, explain the problem, and offer two or three alternatives.
T08|That's the end of the situation. Have you ever received something different from what you ordered? What was it, and what did you do about it? Tell me everything in detail.
"""),
        block('holidays', '명절과 휴일', 'common', """
T09|Let's talk about holidays in your country. How did people celebrate big holidays when you were a child? How do they celebrate them these days? Describe what has changed and why.
T14|Some people think it is fine to travel during big holidays instead of visiting family. What do people in your country say about this? Tell me what you think and give reasons for your opinion.
"""),
    ],
]


def authored_questions(topics, set_number):
    if not REQUIRED_TOPICS.issubset(topics):
        return None
    return assemble_questions(SETS, set_number, BANK_VERSION)
