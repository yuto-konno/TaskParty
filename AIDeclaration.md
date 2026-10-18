## Tai Le, Github: Tai Le:

I used Gemini and Kiro to investigate a bug in the Join Party Modal (JoinPartyModal.jsx) that occurred when pasting an invite code. And it assisted me with some bugs I encountered by helping to point out the locations and find the potential impact. However, I modified the actual code modifications by my solution, because the AI gave solutions were complicated and required changes to multiple additional files.

## Thach Le, Github: Thach Le:

I used Claude to debug the create-quest modal, where every newly created quest was incorrectly marked as “Unassigned”, it was also the final stage of the project and I lost track of the whole codebase. The AI’s proposed code fixes did not work, so I did not use. However, its suggestions helped me identify the real problem was an inconsistency between the feature logic and the database field across different versions of the project, not the code itself.

## Yuto Konno, Github: Yuto Konno:

I used Claude to assess the problem when pie chart wasn't working as inteded. The pie chart should show member’s contribution, however, it wasn’t showing the right amount. It was a struggle to figure out if it was because of CSS or calcuation that was causing the problem because I didn’t write the logic initially. It gave me some ideas of where to look and what kind of approaches do I need to further look into the problem.

## Duy Quan Dao, Github: jonathandao-au:

I used AI to assist with brainstorming the structure of the Party Settings APIs, mainly in settingController.js and partyController.js. I had it demonstrate the GET/PUT flow and validate my reward/level logic, as well as help me understand the logic behind separating party member and leader privileges and React state handling for loading and saving Party Settings. After implementation, for parts that I struggled to debug, AI was there to help identifying problems. For example, it suggested that Party Settings might be using an outdated API route that did not match the integrated project, so that prompted me to check the actual route structure and change it to "/api/party/detail/:partyId/setting". Although another suggestion to frontend resulted in a useEffect being placed incorrectly, causing ESLint errors so I had to restructure it manually. I then retested the APIs in Codespaces using REST Client and corrected issues such as stale authentication tokens and incorrect Party IDs before committing the changes.

## Malcolm Le, Github: Malcolm Le

I used AI for drafting and reviewing Express controllers and routes for API1001, API1002, API2001, API2004, API2005. This include suggestions on Mongoose query, JWT authen, bcrypt pass hash, input validation, HTTP status, error handling. Also for FE part of mine, AI help with intergrating React component with the BE APIs, change mock data with requests, handling authenication tokens, managing loading and error states, updating task completion states.
