import {
  chartIcon,
  eagleNew,
  emojiIcon,
  percentageIcon,
  radarIcon,
  telegramNew,
  twitterNew,
} from "./SVG";
import avatar from "@/assets/images/avatar.avif";
import postAvatar from "@/assets/images/avatars/avatar-4.avif";
import feedAvatar from "@/assets/images/avatars/avatar-5.avif";
import chartHome from "@/assets/images/home/chart.avif";
import chain2 from "@/assets/images/chain/2.svg";

import token16 from "@/assets/images/tokens/token-16.avif";

import leaderboard1 from "@/assets/images/leaderboard/1.webp";
import leaderboard2 from "@/assets/images/leaderboard/2.webp";
import leaderboard3 from "@/assets/images/leaderboard/3.webp";
import leaderboard4 from "@/assets/images/leaderboard/4.webp";
import leaderboard5 from "@/assets/images/leaderboard/5.webp";
import leaderboard6 from "@/assets/images/leaderboard/6.webp";
import leaderboard7 from "@/assets/images/leaderboard/7.webp";
import leaderboard8 from "@/assets/images/leaderboard/8.webp";
import leaderboard9 from "@/assets/images/leaderboard/9.webp";
import leaderboard10 from "@/assets/images/leaderboard/10.webp";
import leaderboard11 from "@/assets/images/leaderboard/11.webp";
import leaderboard12 from "@/assets/images/leaderboard/12.webp";
import leaderboard13 from "@/assets/images/leaderboard/13.webp";
import leaderboard14 from "@/assets/images/leaderboard/14.webp";
import cell1 from "@/assets/images/cells/cell-1.webp";
import cell2 from "@/assets/images/cells/cell-2.webp";
import cell3 from "@/assets/images/cells/cell-3.webp";
import cell4 from "@/assets/images/cells/cell-4.webp";
import cell5 from "@/assets/images/cells/cell-5.webp";
import cell6 from "@/assets/images/cells/cell-6.webp";
import cell7 from "@/assets/images/cells/cell-7.webp";
import cell8 from "@/assets/images/cells/cell-8.webp";
import cell9 from "@/assets/images/cells/cell-9.webp";
import cell10 from "@/assets/images/cells/cell-10.webp";
import cell11 from "@/assets/images/cells/cell-11.webp";
import cell12 from "@/assets/images/cells/cell-12.webp";
import cell13 from "@/assets/images/cells/cell-13.webp";
import cell14 from "@/assets/images/cells/cell-14.webp";

export const postsList = [
  {
    id: "1",
    avatar: avatar,
    name: "God",
    verified: true,
    username: "@LetThereBeLight",
    date: "2h",
    text: (
      <>
        I saw y’all bags. I had to intervene. <br />
        I’m dropping <b>$CABALI</b> to light the path.
        <br /> <br />
        #AddTheButtonElon
      </>
    ),
    comments: "60",
    reposts: "11",
    likes: "546K",
    views: "69M",
  },
];
export const holdersTable = [
  {
    id: "1",
    rank: "#1",
    address: "8747...QGga",
    percentage: 66.44,
    currentAmount: 668.4,
    totalAmount: 999.9,
    value: 37.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "2",
    rank: "#2",
    address: "4567...jgYD",
    percentage: 7.32,
    currentAmount: 73.2,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "3",
    rank: "#3",
    address: "5674...jhHF",
    percentage: 3.54,
    currentAmount: 36.2,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "4",
    rank: "#4",
    address: "5212...SewU",
    percentage: 2.44,
    currentAmount: 26.7,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "5",
    rank: "#5",
    address: "2018...DsAS",
    percentage: 1.44,
    currentAmount: 14.8,
    totalAmount: 999.9,
    value: 10,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "6",
    rank: "#6",
    address: "2172...Ffdt",
    percentage: 1.44,
    currentAmount: 12.7,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "7",
    rank: "#7",
    address: "1237...sDsr",
    percentage: 0.44,
    currentAmount: 10.5,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "8",
    rank: "#8",
    address: "2139...DerC",
    percentage: 0.44,
    currentAmount: 9.8,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "9",
    rank: "#9",
    address: "1277...gszS",
    percentage: 0.44,
    currentAmount: 8.7,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "10",
    rank: "#10",
    address: "1237...HRFr",
    percentage: 0.44,
    currentAmount: 7.5,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
  {
    id: "11",
    rank: "#11",
    address: "8747...QGga",
    percentage: 7.44,
    currentAmount: 8.7,
    totalAmount: 999.9,
    value: 4.4,
    transactionsLink: "#",
    exportLink: "#",
  },
];
export const overlayList = [
  {
    id: "1",
    avatar: feedAvatar,
    name: "IncomeSharks",
    verified: true,
    username: "@IncomeSharks",
    date: "3 days ago",
    text: (
      <>
        <b>$M87</b>
        looks spicy right now
      </>
    ),
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "14",
        name: "Avg ROI",
      },
      {
        id: "2",
        icon: percentageIcon,
        number: "1.07",
        name: "Since posted",
      },
      {
        id: "3",
        icon: radarIcon,
        number: "500",
        name: "First Call",
      },
    ],
    token: "Cabali",
    tokenIcon: token16,
    symbol: "$CABALI",
    safety: "9.3%",
    chart: {
      comment:
        "Elon sold the top and adopted a cucumber with a dream. Certified giga chad move. 🥒🚀",
      image: chartHome,
    },
    details: {
      called: "$1.9873",
      now: "$4.8686",
      shilled: "200 times",
    },
    project: {
      address: "0xabc123...def",
      chain: "Solana",
      icon: chain2,
      profile: "@cabali_ai",
    },
    community: {
      tracked: "300 degens",
      price: "~$0.04",
      meter: 80,
      follower: "12.5k",
    },
    tweets: [
      {
        id: "1",
        avatar: postAvatar,
        name: "Elon Musk",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$CABALI </b>
            is simply smart. Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: postAvatar,
        name: "Elon Musk",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$CABALI </b>
            is the only name that is always relevant. I bought more
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: postAvatar,
        name: "Elon Musk",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$CABALI </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: postAvatar,
        name: "Elon Musk",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b> $CABALI.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: postAvatar,
        name: "Elon Musk",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b> $CABALI</b> will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
];
// new
export const faqList = [
  {
    id: "1",
    question: "1. When does my ad expire?",
    answer: "When BTC hits 1M",
  },
  {
    id: "2",
    question: "2. What’s the leaderboard for?",
    answer:
      "Big dick move. Get your project featured on the most prime location.",
  },
  {
    id: "3",
    question: "3. How to buy?",
    answer: "Click the slice you want. Pay. Done",
  },
];
export const leaderboardList = [
  {
    id: "1",
    name: "Murad 💹🧲",
    avatar: leaderboard1,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "2",
    name: "Marvin McKinney",
    avatar: leaderboard2,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "3",
    name: "Kristin Watson",
    avatar: leaderboard3,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "4",
    name: "Wade Warren",
    avatar: leaderboard4,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
      {
        id: "4",
        icon: emojiIcon,
      },
    ],
  },
  {
    id: "5",
    name: "Devon Lane",
    avatar: leaderboard5,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "6",
    name: "Guy Hawkins",
    avatar: leaderboard6,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "7",
    name: "Theresa Webb",
    avatar: leaderboard7,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "8",
    name: "Floyd Miles",
    avatar: leaderboard8,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "9",
    name: "Cameron Williamson",
    avatar: leaderboard9,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "10",
    name: "Annette Black",
    avatar: leaderboard10,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "11",
    name: "Wade Warren",
    avatar: leaderboard11,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "12",
    name: "Albert Flores",
    avatar: leaderboard12,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "13",
    name: "Brooklyn Simmons",
    avatar: leaderboard13,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "14",
    name: "Leslie Alexander",
    avatar: leaderboard14,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "15",
    name: "Cameron Williamson",
    avatar: leaderboard1,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "16",
    name: "Ralph Edwards",
    avatar: leaderboard2,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "17",
    name: "Bessie Cooper",
    avatar: leaderboard3,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "18",
    name: "Jerome Bell",
    avatar: leaderboard4,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "19",
    name: "Guy Hawkins",
    avatar: leaderboard5,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "20",
    name: "Kathryn Murphy",
    avatar: leaderboard6,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "21",
    name: "Jane Cooper",
    avatar: leaderboard7,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "22",
    name: "Arlene McCoy",
    avatar: leaderboard8,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "23",
    name: "Dianne Russell",
    avatar: leaderboard9,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "24",
    name: "Darlene Robertson",
    avatar: leaderboard10,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "25",
    name: "Ronald Richards",
    avatar: leaderboard11,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "26",
    name: "Leslie Alexander",
    avatar: leaderboard12,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "27",
    name: "Cody Fisher",
    avatar: leaderboard13,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "28",
    name: "Darlene Robertson",
    avatar: leaderboard14,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "29",
    name: "Savannah Nguyen",
    avatar: leaderboard1,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "30",
    name: "Jenny Wilson",
    avatar: leaderboard2,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "31",
    name: "Jacob Jones",
    avatar: leaderboard3,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "32",
    name: "Robert Fox",
    avatar: leaderboard4,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "33",
    name: "Courtney Henry",
    avatar: leaderboard5,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "34",
    name: "Marvin McKinney",
    avatar: leaderboard6,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "35",
    name: "Robert Fox",
    avatar: leaderboard7,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "36",
    name: "Cameron Williamson",
    avatar: leaderboard8,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "37",
    name: "Savannah Nguyen",
    avatar: leaderboard9,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "38",
    name: "Eleanor Pena",
    avatar: leaderboard10,
    description: "best meme coin in the space",
    currentPos: true,

    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "39",
    name: "Esther Howard",
    avatar: leaderboard11,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
  {
    id: "40",
    name: "Darrell Steward",
    avatar: leaderboard12,
    description: "best meme coin in the space",
    social: [
      {
        id: "1",
        icon: twitterNew,
      },
      {
        id: "2",
        icon: telegramNew,
      },
      {
        id: "3",
        icon: eagleNew,
      },
    ],
  },
];
export const cartList = [
  {
    id: "1",
    number: 100,
    name: "Dick slice",
  },
  {
    id: "2",
    number: 101,
    name: "Dick slice",
  },
  {
    id: "3",
    number: 102,
    name: "Dick slice",
  },
];
export const cellList = [
  {
    id: "1",
    image: cell1,
    modalType: "status",
  },
  {
    id: "2",
    image: cell2,
    modalType: "status",
  },
  {
    id: "3",
    image: cell3,
    modalType: "status",
  },
  {
    id: "4",
    image: cell4,
    modalType: "status",
  },
  {
    id: "5",
    image: cell5,
    modalType: "status",
  },
  {
    id: "6",
    image: cell6,
    modalType: "status",
  },
  {
    id: "7",
    image: cell7,
    modalType: "status",
  },
  {
    id: "8",
    image: cell8,
    modalType: "status",
  },
  {
    id: "9",
    image: cell9,
    modalType: "status",
  },
  {
    image: cell10,
    modalType: "status",
  },
  {
    image: cell11,
    modalType: "status",
  },
  {
    image: cell12,
    modalType: "status",
  },
  {
    image: cell13,
    modalType: "status",
  },
  {
    image: cell14,
    modalType: "status",
  },
  {
    id: "1",

    image: cell1,
    modalType: "tile",
  },
  {
    id: "2",

    image: cell2,
    modalType: "tile",
  },
  {
    id: "3",

    image: cell3,
    modalType: "tile",
  },
  {
    id: "4",

    image: cell4,
    modalType: "tile",
  },
  {
    id: "5",

    image: cell5,
    modalType: "tile",
  },
  {
    id: "6",

    image: cell6,
    modalType: "tile",
  },
  {
    id: "7",

    image: cell7,
    modalType: "tile",
  },
  {
    id: "8",

    image: cell8,
    modalType: "tile",
  },
  {
    id: "9",

    image: cell9,
    modalType: "tile",
  },
  {
    id: "10",

    image: cell10,
    modalType: "tile",
  },
  {
    id: "11",

    image: cell11,
    modalType: "tile",
  },
  {
    id: "12",

    image: cell12,
    modalType: "tile",
  },
  {
    id: "13",

    image: cell13,
    modalType: "tile",
  },
  {
    id: "14",

    image: cell14,
    modalType: "tile",
  },
  {
    id: "1",

    image: cell1,
    modalType: "tile",
  },
  {
    id: "2",

    image: cell2,
    modalType: "tile",
  },
  {
    id: "3",

    image: cell3,
    modalType: "tile",
  },
  {
    id: "4",

    image: cell4,
    modalType: "tile",
  },
  {
    id: "5",

    image: cell5,
    modalType: "tile",
  },
  {
    id: "6",

    image: cell6,
    modalType: "tile",
  },
  {
    id: "7",

    image: cell7,
    modalType: "tile",
  },
  {
    id: "8",

    image: cell8,
    modalType: "tile",
  },
  {
    id: "9",

    image: cell9,
    modalType: "tile",
  },
  {
    id: "10",

    image: cell10,
    modalType: "tile",
  },
  {
    id: "11",

    image: cell11,
    modalType: "tile",
  },
  {
    id: "12",

    image: cell12,
    modalType: "tile",
  },
  {
    id: "13",

    image: cell13,
    modalType: "tile",
  },
  {
    id: "14",

    image: cell14,
    modalType: "tile",
  },
  {
    id: "1",

    image: cell1,
    modalType: "tile",
  },
  {
    id: "2",

    image: cell2,
    modalType: "tile",
  },
  {
    id: "3",

    image: cell3,
    modalType: "tile",
  },
  {
    id: "4",

    image: cell4,
    modalType: "tile",
  },
  {
    id: "5",

    image: cell5,
    modalType: "tile",
  },
  {
    id: "6",

    image: cell6,
    modalType: "tile",
  },
  {
    id: "7",

    image: cell7,
    modalType: "tile",
  },
  {
    id: "8",

    image: cell8,
    modalType: "tile",
  },
  {
    id: "9",

    image: cell9,
    modalType: "tile",
  },
  {
    id: "10",

    image: cell10,
    modalType: "tile",
  },
  {
    id: "11",

    image: cell11,
    modalType: "tile",
  },
  {
    id: "12",

    image: cell12,
    modalType: "tile",
  },
  {
    id: "13",

    image: cell13,
    modalType: "tile",
  },
  {
    id: "14",

    image: cell14,
    modalType: "tile",
  },
];
export const cellList2 = [
  {
    id: "1",
    image: cell1,
    modalType: "status",
  },
  {
    id: "2",
    image: cell2,
    modalType: "status",
  },
  {
    id: "3",
    image: cell3,
    modalType: "status",
  },
  {
    id: "4",
    image: cell4,
    modalType: "status",
  },
  {
    id: "5",
    image: cell5,
    modalType: "status",
  },
  {
    id: "6",
    image: cell6,
    modalType: "status",
  },
  {
    id: "7",
    image: cell7,
    modalType: "status",
  },
  {
    id: "8",
    image: cell8,
    modalType: "status",
  },
  {
    id: "9",
    image: cell9,
    modalType: "status",
  },
  {
    image: cell10,
    modalType: "status",
  },
  {
    image: cell11,
    modalType: "status",
  },
  {
    image: cell12,
    modalType: "status",
  },
  {
    image: cell13,
    modalType: "status",
  },
  {
    image: cell14,
    modalType: "status",
  },
  {
    id: "1",

    image: cell1,
    modalType: "tile",
  },
  {
    id: "2",

    image: cell2,
    modalType: "tile",
  },
  {
    id: "3",

    image: cell3,
    modalType: "tile",
  },
  {
    id: "4",

    image: cell4,
    modalType: "tile",
  },
  {
    id: "5",

    image: cell5,
    modalType: "tile",
  },
  {
    id: "6",

    image: cell6,
    modalType: "tile",
  },
  {
    id: "7",

    image: cell7,
    modalType: "tile",
  },
  {
    id: "8",

    image: cell8,
    modalType: "tile",
  },
  {
    id: "9",

    image: cell9,
    modalType: "tile",
  },
  {
    id: "10",

    image: cell10,
    modalType: "tile",
  },
  {
    id: "11",

    image: cell11,
    modalType: "tile",
  },
  {
    id: "12",

    image: cell12,
    modalType: "tile",
  },
  {
    id: "13",

    image: cell13,
    modalType: "tile",
  },
  {
    id: "14",

    image: cell14,
    modalType: "tile",
  },
  {
    id: "1",

    image: cell1,
    modalType: "tile",
  },
  {
    id: "2",

    image: cell2,
    modalType: "tile",
  },
  {
    id: "3",

    image: cell3,
    modalType: "tile",
  },
  {
    id: "4",

    image: cell4,
    modalType: "tile",
  },
  {
    id: "5",

    image: cell5,
    modalType: "tile",
  },
  {
    id: "6",

    image: cell6,
    modalType: "tile",
  },
  {
    id: "7",

    image: cell7,
    modalType: "tile",
  },
  {
    id: "8",

    image: cell8,
    modalType: "tile",
  },
  {
    id: "9",

    image: cell9,
    modalType: "tile",
  },
  {
    id: "10",

    image: cell10,
    modalType: "tile",
  },
  {
    id: "11",

    image: cell11,
    modalType: "tile",
  },
  {
    id: "12",

    image: cell12,
    modalType: "tile",
  },
  {
    id: "13",

    image: cell13,
    modalType: "tile",
  },
  {
    id: "14",

    image: cell14,
    modalType: "tile",
  },
  {
    id: "1",

    image: cell1,
    modalType: "tile",
  },
  {
    id: "2",

    image: cell2,
    modalType: "tile",
  },
  {
    id: "3",

    image: cell3,
    modalType: "tile",
  },
  {
    id: "4",

    image: cell4,
    modalType: "tile",
  },
  {
    id: "5",

    image: cell5,
    modalType: "tile",
  },
  {
    id: "6",

    image: cell6,
    modalType: "tile",
  },
  {
    id: "7",

    image: cell7,
    modalType: "tile",
  },
  {
    id: "8",

    image: cell8,
    modalType: "tile",
  },
  {
    id: "9",

    image: cell9,
    modalType: "tile",
  },
  {
    id: "10",

    image: cell10,
    modalType: "tile",
  },
  {
    id: "11",

    image: cell11,
    modalType: "tile",
  },
  {
    id: "12",

    image: cell12,
    modalType: "tile",
  },
  {
    id: "13",

    image: cell13,
    modalType: "tile",
  },
  {
    id: "14",

    image: cell14,
    modalType: "tile",
  },
];
