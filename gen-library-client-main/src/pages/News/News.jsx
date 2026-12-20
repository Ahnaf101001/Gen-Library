import StoryList from "../../components/StoryList";
import PageHeader from "../../components/PageHeader";
import { usePageTitle } from "../../lib/usePageTitle";
import rowling from "../../assets/optimized/news-rowling.webp";
import atwood from "../../assets/optimized/news-atwood.webp";
import martin from "../../assets/optimized/news-martin.webp";
import rooney from "../../assets/optimized/news-rooney.webp";
import king from "../../assets/optimized/news-king.webp";

const stories = [
    {
        title: "J.K. Rowling Announces New Children’s Book Series",
        text: "The beloved author of the Harry Potter series, J.K. Rowling, surprised fans with the announcement of a new children’s book series. Titled “The Chronicles of Ara,” the series is said to delve into a magical world filled with adventure and mystery, captivating readers of all ages.",
        image: rowling,
    },
    {
        title: "Margaret Atwood Wins Nobel Prize in Literature",
        text: "Renowned Canadian author Margaret Atwood has been awarded the Nobel Prize in Literature for her extraordinary contributions to literature. Atwood’s thought-provoking novels, including “The Handmaid’s Tale” and “Alias Grace,” have gained international acclaim for their exploration of complex themes and compelling narratives.",
        image: atwood,
    },
    {
        title: "George R.R. Martin Reveals Progress on “The Winds of Winter”",
        text: "Fans eagerly awaiting the next installment in the “A Song of Ice and Fire” series received an update from author George R.R. Martin. In a recent blog post, Martin shared insights into his progress on “The Winds of Winter,” expressing optimism about the book’s completion and hinting at the epic twists and turns awaiting readers in the highly anticipated novel.",
        image: martin,
    },
    {
        title: "Sally Rooney’s Latest Novel Sparks Controversy",
        text: "Acclaimed Irish author Sally Rooney’s latest novel, “The Lovers,” has sparked controversy among readers and critics alike. Delving into themes of love, betrayal, and power dynamics, Rooney’s unflinching portrayal of relationships has ignited heated debates about the nature of romance and morality in modern society.",
        image: rooney,
    },
    {
        title: "Stephen King Collaborates with Son Owen King on New Thriller",
        text: "Master of horror Stephen King has joined forces with his son, author Owen King, to co-write a chilling new thriller titled “Bloodlines.” Set in a small New England town plagued by a series of mysterious disappearances, the novel promises to deliver the trademark suspense and supernatural elements that have made both Kings literary legends in their own right.",
        image: king,
    },
];

const News = () => {
    usePageTitle("News");
    return (
        <div className="page">
            <PageHeader title="News">Sample stories written for this demo site. They are fictional.</PageHeader>
            <StoryList stories={stories} />
        </div>
    );
};

export default News;
