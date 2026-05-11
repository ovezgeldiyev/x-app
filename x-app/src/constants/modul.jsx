import {
  chartIcon,
  chartIcon2,
  eyeIcon2,
  percentageIcon,
  radarIcon,
} from "./SVG";
import postAvatar from "@/assets/images/avatars/avatar-4.avif";
import feedAvatar from "@/assets/images/avatars/avatar-5.avif";
import feedAvatar2 from "@/assets/images/avatars/avatar-6.avif";
import trackAvatar1 from "@/assets/images/avatars/avatar-7.avif";
import trackAvatar2 from "@/assets/images/avatars/avatar-8.avif";
import trackAvatar3 from "@/assets/images/avatars/avatar-9.avif";
import postingAvatar1 from "@/assets/images/avatars/avatar-10.avif";
import postingAvatar2 from "@/assets/images/avatars/avatar-11.avif";
import roiAvatar1 from "@/assets/images/avatars/avatar-12.avif";
import roiAvatar2 from "@/assets/images/avatars/avatar-13.avif";
import roiAvatar3 from "@/assets/images/avatars/avatar-5.avif";
import roiAvatar4 from "@/assets/images/avatars/avatar-14.avif";
import roiAvatar5 from "@/assets/images/avatars/avatar-15.avif";
import bullAvatar1 from "@/assets/images/avatars/avatar-16.avif";
import bullAvatar2 from "@/assets/images/avatars/avatar-17.avif";
import bullAvatar3 from "@/assets/images/avatars/avatar-18.avif";
import favorAvatar1 from "@/assets/images/avatars/avatar-19.avif";
import favorAvatar2 from "@/assets/images/avatars/avatar-20.avif";
import favorAvatar3 from "@/assets/images/avatars/avatar-21.avif";
import favorAvatar4 from "@/assets/images/avatars/avatar-22.avif";
import favorAvatar5 from "@/assets/images/avatars/avatar-23.avif";
import alphaAvatar1 from "@/assets/images/alpha/1.avif";
import alphaAvatar2 from "@/assets/images/alpha/2.avif";
import alphaAvatar3 from "@/assets/images/alpha/3.avif";
import alphaAvatar4 from "@/assets/images/alpha/4.avif";
import alphaAvatar5 from "@/assets/images/alpha/5.avif";
import cabalAvatar1 from "@/assets/images/avatars/avatar-24.avif";
import cabalAvatar2 from "@/assets/images/avatars/avatar-25.avif";
import cabalAvatar3 from "@/assets/images/avatars/avatar-26.avif";
import shilledAvatar1 from "@/assets/images/shilled/1.avif";
import shilledAvatar2 from "@/assets/images/shilled/2.avif";
import shilledAvatar3 from "@/assets/images/shilled/3.avif";
import shilledAvatar4 from "@/assets/images/shilled/4.avif";
import shilledAvatar5 from "@/assets/images/shilled/5.avif";

import bullIcon from "@/assets/images/icons/bull.svg";
import letterIcon from "@/assets/images/icons/letter.svg";

import chain1 from "@/assets/images/chain/1.svg";
import chain2 from "@/assets/images/chain/2.svg";
import chain3 from "@/assets/images/chain/3.svg";
import chain4 from "@/assets/images/chain/4.svg";
import chain5 from "@/assets/images/chain/5.svg";
import chain6 from "@/assets/images/chain/6.svg";
import chain7 from "@/assets/images/chain/7.svg";
import chartHome from "@/assets/images/home/chart.avif";
import chart from "@/assets/images/calls/chart.avif";
import chart1 from "@/assets/images/calls/chart-1.avif";
import chart2 from "@/assets/images/calls/chart-2.avif";
import chart3 from "@/assets/images/calls/chart-3.avif";
import chart4 from "@/assets/images/calls/chart-4.avif";
import token1 from "@/assets/images/tokens/token-1.avif";
import token2 from "@/assets/images/tokens/token-2.avif";
import token3 from "@/assets/images/tokens/token-3.avif";
import token4 from "@/assets/images/tokens/token-4.avif";
import token5 from "@/assets/images/tokens/token-5.avif";
import token6 from "@/assets/images/tokens/token-6.avif";
import token7 from "@/assets/images/tokens/token-7.avif";
import token8 from "@/assets/images/tokens/token-8.avif";
import token9 from "@/assets/images/tokens/token-9.avif";
import token10 from "@/assets/images/tokens/token-10.avif";
import token11 from "@/assets/images/tokens/token-11.avif";
import token12 from "@/assets/images/tokens/token-12.avif";
import token13 from "@/assets/images/tokens/token-13.avif";
import token14 from "@/assets/images/tokens/token-14.avif";
import token15 from "@/assets/images/tokens/token-15.avif";
import token16 from "@/assets/images/tokens/token-16.avif";
import token17 from "@/assets/images/tokens/token-17.avif";

import shilledToken1 from "@/assets/images/shilled-slider/1.avif";
import shilledToken2 from "@/assets/images/shilled-slider/2.avif";
import shilledToken3 from "@/assets/images/shilled-slider/3.avif";
import shilledToken4 from "@/assets/images/shilled-slider/4.avif";
import shilledToken5 from "@/assets/images/shilled-slider/5.avif";
import shilledToken6 from "@/assets/images/shilled-slider/6.avif";
import shilledToken7 from "@/assets/images/shilled-slider/7.avif";

import performToken1 from "@/assets/images/perform-slider/1.avif";
import performToken2 from "@/assets/images/perform-slider/2.avif";
import performToken3 from "@/assets/images/perform-slider/3.avif";
import performToken4 from "@/assets/images/perform-slider/4.avif";
import kolsChart1 from "@/assets/images/kols/chart-1.avif";
import kolsChart2 from "@/assets/images/kols/chart-2.avif";

export const postsList = [
  {
    id: "1",
    avatar: postAvatar,
    name: "Elon Musk",
    verified: true,
    username: "@elonmusk",
    date: "1 days ago",
    text: (
      <>
        Sold all my <b>Doge</b> $ for <b>$Pickle</b>. <br /> Because{" "}
        <b>$Pickle</b> wasn’t just a dog. <br /> She wasn’t a pet. <br /> She
        was a legend. <br /> And legends don’t die. <br /> Send it 🚀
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
export const tweetsList = [
  {
    id: "1",
    avatar: roiAvatar2,
    name: "CryptoSkull",
    verified: true,
    username: "@cryptoskullx",
    date: "Apr 5",
    text: (
      <>
        <b>$DSync</b>
        will retire my bloodline
      </>
    ),
    comments: "56",
    reposts: "20",
    likes: "56K",
    views: "16k",
  },
  {
    id: "2",
    avatar: roiAvatar2,
    name: "CryptoSkull",
    verified: true,
    username: "@cryptoskullx",
    date: "Apr 5",
    text: (
      <>
        I woke up happy. I bought more <b>$DSync</b>
      </>
    ),
    comments: "56",
    reposts: "20",
    likes: "56K",
    views: "16k",
  },
  {
    id: "3",
    avatar: roiAvatar2,
    name: "CryptoSkull",
    verified: true,
    username: "@cryptoskullx",
    date: "Apr 5",
    text: (
      <>
        <b>$DSync</b> sent it hard 1111
      </>
    ),
    comments: "56",
    reposts: "20",
    likes: "56K",
    views: "16k",
  },
  {
    id: "4",
    avatar: roiAvatar2,
    name: "CryptoSkull",
    verified: true,
    username: "@cryptoskullx",
    date: "Apr 5",
    text: (
      <>
        Here’s why I think <b>$DSync</b> is going to the moon
      </>
    ),
    comments: "56",
    reposts: "20",
    likes: "56K",
    views: "16k",
  },
  {
    id: "5",
    avatar: roiAvatar2,
    name: "CryptoSkull",
    verified: true,
    username: "@cryptoskullx",
    date: "Apr 5",
    text: (
      <>
        <b>$DSync</b> will retire my bloodline
      </>
    ),
    comments: "56",
    reposts: "20",
    likes: "56K",
    views: "16k",
  },
];
export const shilledList = [
      {
        id: "1",
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b> $Pickle </b>
             was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle </b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b> $Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b> $Pickle</b> will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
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
    token: "Pickle",
    tokenIcon: token3,
    symbol: "$Pickle",
    safety: "9.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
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
      profile: "@Pickle",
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
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle </b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle </b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b> $Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b> $Pickle</b> will retire my bloodline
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
export const feedList = [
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
    token: "M E S S I E R",
    tokenIcon: token1,
    symbol: "$M87",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart1,
    },
    details: {
      called: "$4.56",
      now: "$4.8686",
      shilled: "200 times",
    },
    project: {
      address: "0xabc123...def",
      chain: "Ethereum",
      icon: chain1,
      profile: "@MessierM87",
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
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b>$Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b> will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "2",
    avatar: feedAvatar2,
    name: "MEL",
    verified: true,
    username: "@melimeen",
    date: "3 days ago",
    text: (
      <>
        If <b>$LOFI</b> was a real man, I’d date him. Higher 🚀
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
    token: "Lofi The Yeti",
    tokenIcon: token2,
    symbol: "$lofitheyeti",
    safety: "40.3%",

    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart1,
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
      profile: "@MoonCoin",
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
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b>$Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b> will retire my bloodline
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
export const trackedList = [
  {
    id: "1",
    avatar: trackAvatar1,
    name: "Bluntz",
    verified: true,
    username: "@Bluntz_Capital",
    date: "3 days ago",
    tracked: true,
    text: (
      <>
        <b>$SPX</b>
        looking increasingly like its going to be the first top 100 memecoin to
        get back to all time highs
      </>
    ),
    list: [
      {
        id: "1",
        icon: eyeIcon2,
        number: "500",
        name: "Since tracked",
      },
      {
        id: "2",
        icon: chartIcon,
        number: "13",
        name: "Avg ROI",
      },
      {
        id: "3",
        icon: percentageIcon,
        number: "1.07",
        name: "Since posted",
      },
    ],
    token: "SPX6900",
    tokenIcon: token4,
    symbol: "$SPX",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart2,
    },
    details: {
      called: "$1.9873",
      now: "$4.8686",
      shilled: "200 times",
    },
    project: {
      address: "0xabc123...def",
      chain: "Ethereum",
      icon: chain1,
      profile: "@SPX6900aeons",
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
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b>$Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b> will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "2",
    avatar: trackAvatar2,
    name: "Byzantine General",
    verified: true,
    username: "@ByzGeneral",
    date: "7 days ago",
    tracked: true,
    text: (
      <>
        $100m mcap next. <b> $LIQD </b>
      </>
    ),
    list: [
      {
        id: "1",
        icon: eyeIcon2,
        number: "500",
        name: "Since tracked",
      },
      {
        id: "2",
        icon: chartIcon,
        number: "13",
        name: "Avg ROI",
      },
      {
        id: "3",
        icon: percentageIcon,
        number: "1.07",
        name: "Since posted",
      },
    ],
    token: "LiquidLaunch",
    tokenIcon: token5,
    symbol: "$LIQD",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart3,
    },
    details: {
      called: "$1.9873",
      now: "$4.8686",
      shilled: "200 times",
    },
    project: {
      address: "0xabc123...def",
      chain: "HyperEVM",
      icon: chain7,
      profile: "@LiquidLaunchHL",
    },
    community: {
      tracked: "300 degens",
      price: "~$0.04",
      meter: 50,
      follower: "12.5k",
    },
    tweets: [
      {
        id: "1",
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b>$Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b> will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "3",
    avatar: trackAvatar3,
    name: "MrPunk.eth",
    verified: true,
    username: "@mrpunkdoteth",
    date: "15 days ago",
    tracked: true,
    text: (
      <>
        <b> $MINI </b> is the easiest 20x
      </>
    ),
    list: [
      {
        id: "1",
        icon: eyeIcon2,
        number: "500",
        name: "Since tracked",
      },
      {
        id: "2",
        icon: chartIcon,
        number: "13",
        name: "Avg ROI",
      },
      {
        id: "3",
        icon: percentageIcon,
        number: "1.07",
        name: "Since posted",
      },
    ],
    token: "mini",
    tokenIcon: token6,
    symbol: "$mini",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart4,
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
      profile: "@minigangsol",
    },
    community: {
      tracked: "300 degens",
      price: "~$0.04",
      meter: 20,
      follower: "12.5k",
    },
    tweets: [
      {
        id: "1",
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b>$Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b> will retire my bloodline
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
export const feedFilter = [
  {
    id: "1",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "Last 6 Hours",
        checked: true,
      },
      {
        id: "2",
        text: "Last 24 Hours",
      },
      {
        id: "3",
        text: "Last 7 Days",
      },
    ],
  },
  {
    id: "2",
    title: "Chain",
    list: [
      {
        id: "1",
        text: "Ethereum",
        chain: chain1,
        checked: true,
      },
      {
        id: "2",
        text: "Solana",
        chain: chain2,
      },
      {
        id: "3",
        text: "Base",
        chain: chain3,
      },
      {
        id: "4",
        text: "BSC",
        chain: chain4,
      },
      {
        id: "5",
        text: "Avalanche",
        chain: chain5,
      },
      {
        id: "6",
        text: "Other",
        chain: chain6,
      },
    ],
  },
  {
    id: "3",
    title: "Market Cap",
    list: [
      {
        id: "1",
        text: "Micro-cap (< $1M)",
        checked: true,
      },
      {
        id: "2",
        text: "Small-cap ($1M–$10M)",
      },
      {
        id: "3",
        text: "Mid-cap ($10M–$100M)",
      },
      {
        id: "4",
        text: "Large-cap ($100M+)",
      },
    ],
  },
];
export const feedFilter2 = [
  {
    id: "1",
    title: "Current ROI",
    list: [
      {
        id: "1",
        text: "Still early",
        checked: true,
      },
      {
        id: "2",
        text: "Highest",
      },
    ],
  },
  {
    id: "2",
    title: "Degen Grok Analysis (Long/Short)",
    list: [
      {
        id: "1",
        text: "Long",
        checked: true,
      },
      {
        id: "2",
        text: "Short",
      },
    ],
  },
];
export const trackFilter = [
  {
    id: "1",
    title: "ROI",
    list: [
      {
        id: "1",
        text: "Highest",
        checked: true,
      },
      {
        id: "2",
        text: "Lowes",
      },
      {
        id: "3",
        text: "Newest",
        checked: true,
      },
      {
        id: "4",
        text: "Latest",
      },
    ],
  },
  {
    id: "2",
    title: "Chain",
    list: [
      {
        id: "1",
        text: "Ethereum",
        chain: chain1,
        checked: true,
      },
      {
        id: "2",
        text: "Solana",
        chain: chain2,
      },
      {
        id: "3",
        text: "Base",
        chain: chain3,
      },
      {
        id: "4",
        text: "BSC",
        chain: chain4,
      },
      {
        id: "5",
        text: "Avalanche",
        chain: chain5,
      },
      {
        id: "6",
        text: "Other",
        chain: chain6,
      },
    ],
  },
  {
    id: "3",
    title: "Market Cap",
    list: [
      {
        id: "1",
        text: "Micro-cap (< $1M)",
        checked: true,
      },
      {
        id: "2",
        text: "Small-cap ($1M–$10M)",
      },
      {
        id: "3",
        text: "Mid-cap ($10M–$100M)",
      },
      {
        id: "4",
        text: "Large-cap ($100M+)",
      },
    ],
  },
];
export const shilledSlider = [
  {
    id: "1",
    token: shilledToken1,
    name: "GIGA",
    chain: chain2,
    price: "$196.0M",
    mentions: "546",
  },
  {
    id: "2",
    token: shilledToken2,
    name: "FWOG",
    chain: chain2,
    price: "$43.2M",
    mentions: "87k",
  },
  {
    id: "3",
    token: shilledToken3,
    name: "MUMU",
    chain: chain1,
    price: "$8.4M",
    mentions: "24",
  },
  {
    id: "4",
    token: shilledToken4,
    name: "MOODENG",
    chain: chain2,
    price: "$155.9M",
    mentions: "69",
  },
  {
    id: "5",
    token: shilledToken5,
    name: "MICHI",
    chain: chain2,
    price: "$17.4M",
    mentions: "2M",
  },
  {
    id: "6",
    token: shilledToken6,
    name: "SPX6900",
    chain: chain1,
    price: "$1.25B",
    mentions: "20K",
  },
  {
    id: "7",
    token: shilledToken7,
    name: "BR",
    chain: chain1,
    price: "$10.0M",
    mentions: "1K",
  },
];
export const hottestFilter = [
  {
    id: "1",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "Last 6 Hours",
        checked: true,
      },
      {
        id: "2",
        text: "Last 24 Hours",
      },
      {
        id: "3",
        text: "Last 7 Days",
      },
    ],
  },
  {
    id: "2",
    title: "Chain",
    list: [
      {
        id: "1",
        text: "Ethereum",
        chain: chain1,
        checked: true,
      },
      {
        id: "2",
        text: "Solana",
        chain: chain2,
      },
      {
        id: "3",
        text: "Base",
        chain: chain3,
      },
      {
        id: "4",
        text: "BSC",
        chain: chain4,
      },
      {
        id: "5",
        text: "Avalanche",
        chain: chain5,
      },
      {
        id: "6",
        text: "Other",
        chain: chain6,
      },
    ],
  },
  {
    id: "3",
    title: "Market Cap",
    list: [
      {
        id: "1",
        text: "Micro-cap (< $1M)",
        checked: true,
      },
      {
        id: "2",
        text: "Small-cap ($1M–$10M)",
      },
      {
        id: "3",
        text: "Mid-cap ($10M–$100M)",
      },
      {
        id: "4",
        text: "Large-cap ($100M+)",
      },
    ],
  },
];
export const rugsFilter = [
  {
    id: "1",
    title: "Bullposts",
    list: [
      {
        id: "1",
        text: ">5",
        checked: true,
      },
      {
        id: "2",
        text: ">10",
      },
      {
        id: "3",
        text: ">30",
      },
      {
        id: "4",
        text: "Range",
      },
    ],
  },
  {
    id: "2",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "7 days after launch",
        checked: true,
      },
      {
        id: "2",
        text: "14 days after launch",
      },
      {
        id: "3",
        text: "21 days after launch",
      },
      {
        id: "4",
        text: "30 days after launch",
      },
    ],
  },
];
export const leaderFilter = [
  {
    id: "2",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "7 days after launch",
        checked: true,
      },
      {
        id: "2",
        text: "14 days after launch",
      },
      {
        id: "3",
        text: "21 days after launch",
      },
      {
        id: "4",
        text: "30 days after launch",
      },
    ],
  },
  {
    id: "1",
    title: "Category",
    list: [
      {
        id: "1",
        text: "AI",
        checked: true,
      },
      {
        id: "2",
        text: "Meme",
      },
      {
        id: "3",
        text: "L2",
      },
      {
        id: "4",
        text: "DeFi",
      },
    ],
  },
  {
    id: "3",
    title: "Market Cap",
    list: [
      {
        id: "1",
        text: "Micro-cap (< $1M)",
        checked: true,
      },
      {
        id: "2",
        text: "Small-cap ($1M–$10M)",
      },
      {
        id: "3",
        text: "Mid-cap ($10M–$100M)",
      },
      {
        id: "4",
        text: "Large-cap ($100M+)",
      },
    ],
  },
];
export const hottestList = [
  {
    id: "1",
    avatar: token4,
    name: "SPX6900",
    username: "$SPX",
    chain: chain1,
    list: [
      {
        id: "1",
        number: "2.7K",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "$1.25B",
        change: "+11.12%",
        name: "Market Cap",
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
    token: "SPX6900",
    tokenIcon: token4,
    symbol: "$SPX",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart,
    },
    project: {
      address: "0xabc123...def",
      chain: "Ethereum",
      icon: chain1,
      profile: "@SPX6900",
    },
    kols: {
      number: 300,
      comments: 100,
    },
    community: {
      tracked: "300 degens",
      price: "~$0.04",
      meter: 80,
      calls: 35,
      follower: "12.5k",
    },
  },
  {
    id: "2",
    avatar: token7,
    name: "TrumpMeme",
    username: "$TRUMP",
    chain: chain2,
    list: [
      {
        id: "1",
        number: "180",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "$45",
        change: "-25.47%",
        name: "Market Cap",
        minus: true,
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
    token: "SPX6900",
    tokenIcon: token4,
    symbol: "$SPX",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart,
    },
    project: {
      address: "0xabc123...def",
      chain: "Solana",
      icon: chain2,
      profile: "@TrumpMeme",
    },
    kols: {
      number: 300,
      comments: 100,
    },
    community: {
      tracked: "300 degens",
      price: "~$0.04",
      meter: 80,
      calls: 35,
      follower: "12.5k",
    },
  },
  {
    id: "3",
    avatar: token8,
    name: "Pepe",
    username: "$PEPE",
    chain: chain1,
    list: [
      {
        id: "1",
        number: "3.9K",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "$4.36B",
        change: "+12.47%",
        name: "Market Cap",
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
    token: "SPX6900",
    tokenIcon: token4,
    symbol: "$SPX",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: chart,
    },
    project: {
      address: "0xabc123...def",
      chain: "Ethereum",
      icon: chain1,
      profile: "@Pepe",
    },
    kols: {
      number: 300,
      comments: 100,
    },
    community: {
      tracked: "300 degens",
      price: "~$0.04",
      meter: 80,
      calls: 35,
      follower: "12.5k",
    },
  },
];
export const leaderboardList = [
  {
    id: "1",
    token: token9,
    name: "Dogwifhat",
    symbol: "$WIF",
    shills: "321",
    roi: "300%",
    mc: "$804.1M",
    list: [
      {
        id: "1",
        number: "200",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "$804.1M",
        change: "+4.65%",
        name: "Market Cap",
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
  },
  {
    id: "2",
    token: token10,
    name: "Popcat",
    symbol: "$POPCAT",
    shills: "287",
    roi: "275%",
    mc: "979.97M",
    list: [
      {
        id: "1",
        number: "200",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "979.97M",
        change: "+4.65%",
        name: "Market Cap",
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
  },
  {
    id: "3",
    token: token11,
    name: "Brett",
    symbol: "$Brett",
    shills: "250",
    roi: "273%",
    mc: "$434.88M",
    list: [
      {
        id: "1",
        number: "200",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "$434.88M",
        change: "+4.65%",
        name: "Market Cap",
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
  },
  {
    id: "4",
    token: token12,
    name: "Moodeng",
    symbol: "$MOODENG",
    shills: "134",
    roi: "240%",
    mc: "$152.68M",
    list: [
      {
        id: "1",
        number: "200",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "$152.68M",
        change: "+4.65%",
        name: "Market Cap",
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
  },
  {
    id: "5",
    token: token4,
    name: "SPX6900",
    symbol: "$SPX",
    shills: "98",
    roi: "200%",
    mc: "$1.3B",
    list: [
      {
        id: "1",
        number: "200",
        change: "+445",
        name: "Number of calls",
      },
      {
        id: "2",
        number: "$1.3B",
        change: "+4.65%",
        name: "Market Cap",
      },
      {
        id: "3",
        number: "Meme",
        name: "Type",
      },
    ],
  },
];
// kols
export const performSlider = [
  {
    id: "1",
    token: performToken1,
    name: "Crush",
    number: 240,
    roi: "Avg. ROI",
    icon: chartIcon2,
  },
  {
    id: "2",
    token: performToken2,
    name: "Caff",
    number: 240,
    roi: "Avg. ROI",
    icon: chartIcon2,
  },
  {
    id: "3",
    token: performToken3,
    name: "Henok",
    number: 240,
    roi: "Avg. ROI",
    icon: chartIcon2,
  },
  {
    id: "4",
    token: performToken4,
    name: "MEL",
    number: 240,
    roi: "Avg. ROI",
    icon: chartIcon2,
  },
];
export const postingList = [
  {
    id: "1",
    avatar: postingAvatar1,
    name: "Ansem",
    username: "@blknoiz06",
    verified: true,
    addIcons: {
      icon1: bullIcon,
      icon2: letterIcon,
    },
    date: "3 days ago",
    text: (
      <>
        Forget love. <b>$MOON</b> is about to print your future.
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
        name: "First call",
      },
    ],
    token: "MOON",
    tokenIcon: token13,
    symbol: "$MOON",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: kolsChart1,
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
      profile: "@MoonCoin",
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
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b>$Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b> will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "2",
    avatar: postingAvatar2,
    name: "CryptoThai",
    verified: true,
    username: "@melimeen",
    date: "3 days ago",
    text: (
      <>
        Send it <b> $HARD </b>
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
        name: "First call",
      },
    ],
    token: "Hard Life",
    tokenIcon: token14,
    symbol: "$HARD",
    safety: "40.3%",
    chart: {
      comment:
        "It’s been 3 days and he still hasn’t texted back. Even your imaginary man is ghosting ya. Maybe you should go to the gym more.",
      image: kolsChart2,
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
      profile: "@HardCoin",
    },
    community: {
      tracked: "300 degens",
      price: "~$0.04",
      meter: 50,
      follower: "12.5k",
    },
    tweets: [
      {
        id: "1",
        avatar: shilledAvatar1,
        name: "Camille Hovsepian",
        verified: true,
        username: "@camilleeian",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
            was my only real competition for Nikita’s love. I lost. Respect.
            Higher!
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: shilledAvatar2,
        name: "Gary Vee",
        verified: true,
        username: "@Gman",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b>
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
        avatar: shilledAvatar3,
        name: "Discord",
        verified: true,
        username: "@Discord",
        date: "3 days ago",
        text: (
          <>
            We bought gas after 90 days. <br />
            We bought <b>$Pickle </b> on day one.
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: shilledAvatar4,
        name: "Donald J Trump",
        verified: true,
        username: "@YourBoss",
        date: "3 days ago",
        text: (
          <>
            When I speak about winners, that’s what I mean. <b>$Pickle.</b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: shilledAvatar5,
        name: "MEL",
        verified: true,
        username: "@melimeen",
        date: "3 days ago",
        text: (
          <>
            <b>$Pickle</b> will retire my bloodline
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
export const postingFilter = [
  {
    id: "1",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "7 days after launch",
        checked: true,
      },
      {
        id: "2",
        text: "14 days after launch",
      },
      {
        id: "3",
        text: "21 days after launch",
      },
      {
        id: "4",
        text: "30 days after launch",
      },
    ],
  },
  {
    id: "2",
    title: "Chain",
    list: [
      {
        id: "1",
        text: "Ethereum",
        chain: chain1,
        checked: true,
      },
      {
        id: "2",
        text: "Solana",
        chain: chain2,
      },
      {
        id: "3",
        text: "Base",
        chain: chain3,
      },
      {
        id: "4",
        text: "BSC",
        chain: chain4,
      },
      {
        id: "5",
        text: "Avalanche",
        chain: chain5,
      },
      {
        id: "6",
        text: "Other",
        chain: chain6,
      },
    ],
  },
  {
    id: "3",
    title: "# Posts",
    list: [
      {
        id: "1",
        text: ">5",
        checked: true,
      },
      {
        id: "2",
        text: ">10",
      },
      {
        id: "3",
        text: ">20",
      },
    ],
  },
];
export const roiList = [
  {
    id: "1",
    avatar: roiAvatar1,
    name: "Henok",
    username: "@henokcrypto",
    verified: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "46",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "40",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "4",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "6",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "2",
    avatar: roiAvatar2,
    name: "CryptoSkull",
    username: "@cryptoskullx",
    verified: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "39",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "35",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "2",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "4",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "3",
    avatar: roiAvatar3,
    name: "IncomeSharks",
    username: "@IncomeSharks",
    verified: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "46",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "57",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "11",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "2",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "4",
    avatar: roiAvatar4,
    name: "Crash",
    username: "@CrashiusClay69",
    verified: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "46",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "37",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "27",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "12",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "5",
    avatar: roiAvatar5,
    name: "sugaR",
    username: "@suganarium",
    verified: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "46",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "12",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "10",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "1",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
];
export const roiFilter = [
  {
    id: "1",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "All time",
        checked: true,
      },
      {
        id: "2",
        text: "Last month",
      },
      {
        id: "3",
        text: "YTD",
      },
      {
        id: "4",
        text: "MTD",
      },
    ],
  },
  {
    id: "2",
    title: "Chain",
    list: [
      {
        id: "1",
        text: "Ethereum",
        chain: chain1,
        checked: true,
      },
      {
        id: "2",
        text: "Solana",
        chain: chain2,
      },
      {
        id: "3",
        text: "Base",
        chain: chain3,
      },
      {
        id: "4",
        text: "BSC",
        chain: chain4,
      },
      {
        id: "5",
        text: "Avalanche",
        chain: chain5,
      },
      {
        id: "6",
        text: "Other",
        chain: chain6,
      },
    ],
  },
  {
    id: "3",
    title: "Category",
    list: [
      {
        id: "1",
        text: "Highest ROI",
      },
      {
        id: "2",
        text: "1-5X calls",
      },
      {
        id: "3",
        text: "5X-10X calls ",
      },
      {
        id: "4",
        text: "10X-50X calls",
      },
      {
        id: "5",
        text: "50X+ calls",
      },
      {
        id: "6",
        text: "Ruggs",
      },
      {
        id: "7",
        text: "R/C Score",
      },
    ],
  },
];
export const bullFilter = [
  {
    id: "1",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "All time",
        checked: true,
      },
      {
        id: "2",
        text: "Last month",
      },
      {
        id: "3",
        text: "YTD",
      },
      {
        id: "4",
        text: "MTD",
      },
    ],
  },
];
export const favoriteFilter = [
  {
    id: "1",
    title: "Timeframe",
    list: [
      {
        id: "1",
        text: "All time",
        checked: true,
      },
      {
        id: "2",
        text: "Last month",
      },
      {
        id: "3",
        text: "YTD",
      },
      {
        id: "4",
        text: "MTD",
      },
    ],
  },
  {
    id: "2",
    title: "Chain",
    list: [
      {
        id: "1",
        text: "Ethereum",
        chain: chain1,
        checked: true,
      },
      {
        id: "2",
        text: "Solana",
        chain: chain2,
      },
      {
        id: "3",
        text: "Base",
        chain: chain3,
      },
      {
        id: "4",
        text: "BSC",
        chain: chain4,
      },
      {
        id: "5",
        text: "Avalanche",
        chain: chain5,
      },
      {
        id: "6",
        text: "Other",
        chain: chain6,
      },
    ],
  },
];
export const bullpostingList = [
  {
    id: "1",
    avatar: bullAvatar1,
    name: "Crypto Fundamentals",
    username: "@BlocksNThoughts",
    verified: true,
    token: token16,
    tokenName: "Cabali",
    chain: chain2,
    symbol: "$cabali",
    posts: 1269,
  },
  {
    id: "2",
    avatar: bullAvatar2,
    name: "EL MAGO",
    username: "@EL__MAG0",
    verified: true,
    token: token8,
    tokenName: "Pepe",
    chain: chain1,
    symbol: "$Pepe",
    posts: 545,
  },
  {
    id: "3",
    avatar: bullAvatar3,
    name: "DonAlt",
    username: "@CryptoDonAlt",
    verified: true,
    token: token10,
    tokenName: "Popcat",
    chain: chain2,
    symbol: "$POPCAT",
    posts: 304,
  },
];
export const favoriteList = [
  {
    id: "1",
    avatar: favorAvatar1,
    name: "Unipcs",
    username: "@theunipcs",
    verified: true,
    favorite: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "46",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "65",
        name: "Total calls",
      },
      {
        id: "3",
        number: "40",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "3",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "6",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "2",
    avatar: favorAvatar2,
    name: "Sell When Over 9000",
    username: "@sell9000",
    verified: true,
    favorite: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "56",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "56",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "8",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "12",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "3",
    avatar: favorAvatar3,
    name: "PlanB",
    username: "@100trillionUSD",
    verified: true,
    favorite: true,

    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "37",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "244",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "89",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "2",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "4",
    avatar: favorAvatar4,
    name: "Crypto Tony",
    username: "@CryptoTony__",
    verified: true,
    favorite: true,
    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "31",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "348",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "54",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "31",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
  {
    id: "5",
    avatar: favorAvatar5,
    name: "Eric Cryptoman",
    username: "@EricCryptoman",
    verified: true,
    favorite: true,

    list: [
      {
        id: "1",
        icon: chartIcon,
        number: "46",
        times: "X",
        name: "Avg. ROI",
      },
      {
        id: "2",
        number: "50",
        name: "Total calls",
      },
      {
        id: "3",
        number: "275",
        name: "1X-5X calls",
      },
      {
        id: "4",
        number: "138",
        name: "5X-10X calls",
      },
      {
        id: "5",
        number: "57",
        name: "10X-Moon",
      },
    ],
    body: [
      {
        id: "1",
        token: token10,
        name: "Popcat",
        symbol: "$POPCAT",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "2",
        token: token9,
        name: "WIF",
        symbol: "$WIF",
        chain: chain2,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "3",
        token: token4,
        name: "SPX6900",
        symbol: "$SPX",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
      {
        id: "4",
        token: token15,
        name: "Destra Network",
        symbol: "$DSync",
        chain: chain1,
        body: [
          {
            id: "1",
            title: "Total Posts:",
            number: "100",
            text: "(See all)",
          },
          {
            id: "2",
            title: "First called at:",
            currency: "$",
            number: "10",
            text: "ATH",
            info: "$0.0032",
          },
          {
            id: "3",
            title: "Max ROI:",
            number: "5.36",
            times: "x",
            info: "436%",
          },
        ],
      },
    ],
  },
];
export const alphaList = [
  {
    id: "1",
    avatar: alphaAvatar1,
    name: "AlphaScout",
    roi: "300%",
    posted: "30K MC",
    number: "300",
    list: [
      {
        id: "1",
        number: "700%",
        text: "Avg ROI",
      },
      {
        id: "2",
        number: "8",
        text: "Alpha Found",
      },
      {
        id: "3",
        number: "12.5k",
        text: "Followers",
      },
      {
        id: "4",
        number: "2021",
        text: "Active since",
      },
    ],
    tweets: [
      {
        id: "1",
        avatar: alphaAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: alphaAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: alphaAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: alphaAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: alphaAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "2",
    avatar: alphaAvatar2,
    name: "DegenRadar",
    roi: "300%",
    posted: "30K MC",
    number: "123",
    list: [
      {
        id: "1",
        number: "700%",
        text: "Avg ROI",
      },
      {
        id: "2",
        number: "8",
        text: "Alpha Found",
      },
      {
        id: "3",
        number: "12.5k",
        text: "Followers",
      },
      {
        id: "4",
        number: "2021",
        text: "Active since",
      },
    ],
    tweets: [
      {
        id: "1",
        avatar: alphaAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: alphaAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: alphaAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: alphaAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: alphaAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "3",
    avatar: alphaAvatar3,
    name: "Gambler",
    roi: "123%",
    posted: "30K MC",
    number: "167",
    list: [
      {
        id: "1",
        number: "700%",
        text: "Avg ROI",
      },
      {
        id: "2",
        number: "8",
        text: "Alpha Found",
      },
      {
        id: "3",
        number: "12.5k",
        text: "Followers",
      },
      {
        id: "4",
        number: "2021",
        text: "Active since",
      },
    ],
    tweets: [
      {
        id: "1",
        avatar: alphaAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: alphaAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: alphaAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: alphaAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: alphaAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "4",
    avatar: alphaAvatar4,
    name: "DegenLover",
    roi: "123%",
    posted: "30K MC",
    number: "555",
    list: [
      {
        id: "1",
        number: "700%",
        text: "Avg ROI",
      },
      {
        id: "2",
        number: "8",
        text: "Alpha Found",
      },
      {
        id: "3",
        number: "12.5k",
        text: "Followers",
      },
      {
        id: "4",
        number: "2021",
        text: "Active since",
      },
    ],
    tweets: [
      {
        id: "1",
        avatar: alphaAvatar4,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: alphaAvatar4,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: alphaAvatar4,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: alphaAvatar4,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: alphaAvatar4,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "5",
    avatar: alphaAvatar5,
    name: "Win190",
    roi: "123%",
    posted: "30K MC",
    number: "10",
    list: [
      {
        id: "1",
        number: "700%",
        text: "Avg ROI",
      },
      {
        id: "2",
        number: "8",
        text: "Alpha Found",
      },
      {
        id: "3",
        number: "12.5k",
        text: "Followers",
      },
      {
        id: "4",
        number: "2021",
        text: "Active since",
      },
    ],
    tweets: [
      {
        id: "1",
        avatar: alphaAvatar5,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: alphaAvatar5,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: alphaAvatar5,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: alphaAvatar5,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: alphaAvatar5,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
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
export const alphaFilter = [
  {
    id: "1",
    title: "Min Posts",
    list: [
      {
        id: "1",
        text: ">5",
        checked: true,
      },
      {
        id: "2",
        text: ">10",
      },
      {
        id: "3",
        text: "Infinity",
      },
      {
        id: "4",
        text: "MTD",
      },
    ],
  },
];
export const cabalList = [
  {
    id: "1",
    avatar: cabalAvatar1,
    name: "Alpha Scout",
    username: "@AlphaScout",
    verified: true,
    score: 98,
    post1: 15,
    post2: 20,
    post3: 11,
    tweets: [
      {
        id: "1",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "2",
    avatar: cabalAvatar2,
    name: "Degen Radar",
    username: "@DegenRadar",
    verified: true,
    score: 24,
    post1: 24,
    post2: 89,
    post3: 37,
    tweets: [
      {
        id: "1",
        avatar: cabalAvatar2,
        name: "Degen Radar",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: cabalAvatar2,
        name: "Degen Radar",
        verified: true,
        username: "@DegenRadar",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: cabalAvatar2,
        name: "Degen Radar",
        verified: true,
        username: "@DegenRadar",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: cabalAvatar2,
        name: "Degen Radar",
        verified: true,
        username: "@DegenRadar",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: cabalAvatar2,
        name: "Degen Radar",
        verified: true,
        username: "@DegenRadar",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "3",
    avatar: cabalAvatar3,
    name: "Robert Fox",
    username: "@DegenRadar",
    verified: true,
    score: 9,
    post1: 45,
    post2: 7,
    post3: 44,
    tweets: [
      {
        id: "1",
        avatar: cabalAvatar3,
        name: "Robert Fox",
        verified: true,
        username: "@RobertFox",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: cabalAvatar3,
        name: "Robert Fox",
        verified: true,
        username: "@RobertFox",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: cabalAvatar3,
        name: "Robert Fox",
        verified: true,
        username: "@RobertFox",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: cabalAvatar3,
        name: "Robert Fox",
        verified: true,
        username: "@RobertFox",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: cabalAvatar3,
        name: "Robert Fox",
        verified: true,
        username: "@RobertFox",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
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
export const promotedList = [
  {
    id: "1",
    avatar: token9,
    name: "WIF",
    username: "$WIF",
    score: 98,
    post1: 15,
    post2: 20,
    post3: 8,
    tweets: [
      {
        id: "1",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: cabalAvatar1,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "2",
    avatar: token10,
    name: "POPCAT",
    username: "$POPCAT",
    score: 24,
    post1: 7,
    post2: 5,
    post3: 23,
    tweets: [
      {
        id: "1",
        avatar: cabalAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: cabalAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: cabalAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: cabalAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: cabalAvatar2,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
    ],
  },
  {
    id: "3",
    avatar: token17,
    name: "DOGE",
    username: "$DOGE",
    score: 9,
    post1: 14,
    post2: 28,
    post3: 4,
    tweets: [
      {
        id: "1",
        avatar: cabalAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "2",
        avatar: cabalAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            I woke up happy. I bought more <b>$LOFI </b>
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "3",
        avatar: cabalAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            sent it hard
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "4",
        avatar: cabalAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            Here’s why I think <b>$LOFI</b> is going to the moon
          </>
        ),
        comments: "60",
        reposts: "11",
        likes: "546K",
        views: "69M",
      },
      {
        id: "5",
        avatar: cabalAvatar3,
        name: "Alpha Scout",
        verified: true,
        username: "@AlphaScout",
        date: "Apr 5",
        text: (
          <>
            <b>$LOFI </b>
            will retire my bloodline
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
