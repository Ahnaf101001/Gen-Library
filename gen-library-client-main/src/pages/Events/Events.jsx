import StoryList from "../../components/StoryList";
import PageHeader from "../../components/PageHeader";
import { usePageTitle } from "../../lib/usePageTitle";
import bookcon from "../../assets/optimized/event-bookcon.webp";
import festival from "../../assets/optimized/event-festival.webp";
import authorTalks from "../../assets/optimized/event-author-talks.webp";
import launch from "../../assets/optimized/event-launch.webp";
import workshop from "../../assets/optimized/event-workshop.webp";

const stories = [
    {
        title: "BookCon 2024",
        text: "BookCon, the premier event for book lovers, returned with a bang in 2024, featuring a star-studded lineup of authors, panels, and book signings. Attendees had the opportunity to meet their favorite authors, discover new releases, and engage in lively discussions on a wide range of literary topics.",
        image: bookcon,
    },
    {
        title: "Literary Festival: Celebrating Diversity in Literature",
        text: "A groundbreaking literary festival took place, focusing on celebrating diversity in literature. The event featured authors from marginalized communities sharing their stories and experiences, as well as discussions on the importance of representation and inclusivity in the publishing industry.",
        image: festival,
    },
    {
        title: "Author Talk Series: Exploring Science Fiction and Fantasy",
        text: "A series of author talks was organized, exploring the intricacies of science fiction and fantasy literature. Renowned authors such as Neil Gaiman, N.K. Jemisin, and Ted Chiang discussed their creative processes, world-building techniques, and the enduring appeal of speculative fiction.",
        image: authorTalks,
    },
    {
        title: "Book Launch Event: Unveiling the Latest Bestsellers",
        text: "A high-profile book launch event was held to unveil the latest bestsellers from top authors. Attendees had the opportunity to mingle with bestselling authors, attend book signings, and get a first look at the most anticipated releases of the year.",
        image: launch,
    },
    {
        title: "Writing Workshop: Mastering the Art of Storytelling",
        text: "Aspiring writers gathered for a writing workshop led by acclaimed authors and industry experts. The workshop covered various aspects of storytelling, including character development, plot structure, and narrative voice, providing attendees with valuable insights and practical advice to hone their craft.",
        image: workshop,
    },
];

const Events = () => {
    usePageTitle("Events");
    return (
        <div className="page">
            <PageHeader title="Events">Sample events for this demo site.</PageHeader>
            <StoryList stories={stories} />
        </div>
    );
};

export default Events;
