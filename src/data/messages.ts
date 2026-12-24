// Messages students sent to Madhavi Ma'am on WhatsApp, with the replies. Grammar is tidied and Marathi is
// translated; no claims are added. Publish only with each student's permission.
export type StudentMessage = { name: string; tag?: string; translated?: boolean; message: string; reply?: string };

export const messageNote = "Messages our students sent to Ma'am on WhatsApp, edited for clarity and translated from Marathi where needed.";

export const studentMessages: StudentMessage[] = [
  {
    name: "Rohan Patil",
    tag: "Placed at Birlasoft",
    message: "Hello Ma'am, this is Rohan Patil. I am happy to share that I have been placed at Birlasoft. The Core Java you taught and the notes you provided really helped me clear the technical round. I am not just saying this, I truly mean it. Thank you once again, Ma'am.",
    reply: "That is wonderful news. Congratulations, Rohan! Thank you for your heartfelt and beautifully written words. It means a lot to me to know that you enjoyed my classes and that they helped you in your interview.",
  },
  {
    name: "Pranay",
    tag: "Placed at Birlasoft",
    translated: true,
    message: "Ma'am, I have been placed at Birlasoft today. Thank you so much. It was on the strength of what you taught me and the knowledge you gave me that I could clear the technical round. Thank you very, very much.",
    reply: "That is excellent news. Congratulations! Thank you for giving me such a good reason to congratulate you. It means a lot to me.",
  },
  {
    name: "Shubham",
    tag: "Placed at Capgemini",
    message: "Thank you so much, Ma'am, for supporting us at all times and for all the hard work you have put in for us. The smile on my face today is only because of your support. Thank you.",
    reply: "You have made me proud. You are all amazing.",
  },
  {
    name: "Mahima Chandane",
    tag: "Placed at Capgemini",
    message: "Thank you so much, Ma'am. The credit goes to you. You made our basics strong enough for us to succeed.",
  },
  {
    name: "Jayesh Raut",
    tag: "Placed at Softcell Technologies",
    message: "I have been placed at Softcell Technologies. Thank you so much, Ma'am, for guiding me at the right time.",
    reply: "Heartiest congratulations, Jayesh! May you always be blessed.",
  },
  {
    name: "Ganesh Sonawane",
    translated: true,
    message: "Thank you, Ma'am, for your support and your teaching. Without it I could not have gained this confidence. If I had not come to your class, my fear of computers might have stayed with me all my life. Had I joined your class during my PICT days, I would have found this confidence then. A teacher is important in life, and that has been proved once again.",
    reply: "It is my duty, dear. Thank you for your appreciation.",
  },
  {
    name: "Unnati Patil",
    tag: "Technical round cleared",
    message: "Ma'am, I have cleared the technical round at Neosoft, Hinjewadi.",
    reply: "That is very good. Well done!",
  },
  {
    name: "Pradnya",
    tag: "Teachers' Day, 2017",
    message: "Dear Teacher, thank you for supporting and enlightening me all along my way. If only I could have your blessings for a lifetime, I would keep succeeding the way I always have. Have a wonderful Teachers' Day.",
    reply: "Thank you, Pradnya.",
  },
];
