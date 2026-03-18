const { Client } = require('@notionhq/client');
const notion = new Client({ auth: 'dummy' });
console.log(Object.keys(notion));
console.log(notion.databases ? Object.keys(notion.databases) : 'no databases');
