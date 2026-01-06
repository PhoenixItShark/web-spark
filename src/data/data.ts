export type CardType = {
  id: number;
  img: string;
  likes: number;
  comments: number;
  date: string;
};

export const mockPosts: CardType[] = [
  {
    id: 1,
    img: "img1",
    likes: 187,
    comments: 42,
    date: "09-08-2016",
  },
  {
    id: 2,
    img: "img2",
    likes: 294,
    comments: 68,
    date: "15-09-2016",
  },
  {
    id: 3,
    img: "img3",
    likes: 156,
    comments: 29,
    date: "22-10-2016",
  },
  {
    id: 4,
    img: "img4",
    likes: 278,
    comments: 91,
    date: "03-11-2016",
  },
  {
    id: 5,
    img: "img5",
    likes: 89,
    comments: 17,
    date: "18-12-2016",
  },
  {
    id: 6,
    img: "img6",
    likes: 245,
    comments: 53,
    date: "07-01-2017",
  },
  {
    id: 7,
    img: "img7",
    likes: 132,
    comments: 34,
    date: "14-02-2017",
  },
  {
    id: 8,
    img: "img8",
    likes: 300,
    comments: 112,
    date: "21-03-2017",
  },
  {
    id: 9,
    img: "img9",
    likes: 201,
    comments: 67,
    date: "05-04-2017",
  },
];
