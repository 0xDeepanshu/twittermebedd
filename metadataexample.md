real twitter meta data example : 
<meta name="twitter:card" content="player"> <meta name="twitter:site" content="@playstackmon"> <meta name="twitter:title" content="Stackmon"> <meta name="twitter:description" content="Play Stackmon"> <meta name="twitter:player" content="https://stackmon.fun/"> <meta name="twitter:player:width" content="1280"> <meta name="twitter:player:height" content="1280"> <meta name="twitter:image" content="https://stackmon.fun/TemplateData/Coverr.png">

//this is i think that should look like for twitter in my project

export const metadata = {
  title: "Stackmon",
  description: "Play Stackmon",
  twitter: {
    card: "player",
    site: "@playstackmon",
    title: "Stackmon",
    description: "Play Stackmon",
    images: ["https://stackmon.fun/TemplateData/Coverr.png"],
    players: [
      {
        playerUrl: "https://stackmon.fun/",
        width: 1280,
        height: 1280,
      },
    ],
  },
};


my image : https://twittermebedd.vercel.app/TemplateData/Coverr.png
//my vercel link : https://twittermebedd.vercel.app/