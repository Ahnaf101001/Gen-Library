import { useEffect } from "react";

const Events = () => {

    useEffect(() => {
        document.title = "GL | Events"
    }, []);

    return (
        <div className="flex flex-col gap-[50px]">
            <div className="m-auto flex flex-col gap-4">
                <h1 className="text-7xl m-auto">Events</h1>
                <p className="text-xl">Here are the daily ongoing events!!</p>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/RbR7rdW/Book-Con-2024.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">BookCon 2024</h1>
                        <p className="py-6">BookCon, the premier event for book lovers, returned with a bang in 2024, featuring a star-studded lineup of authors, panels, and book signings. Attendees had the opportunity to meet their favorite authors, discover new releases, and engage in lively discussions on a wide range of literary topics.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/y5tH9qV/Literary-Festival-Celebrating-Diversity-in-Literature.webp" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Literary Festival: Celebrating Diversity in Literature</h1>
                        <p className="py-6">A groundbreaking literary festival took place, focusing on celebrating diversity in literature. The event featured authors from marginalized communities sharing their stories and experiences, as well as discussions on the importance of representation and inclusivity in the publishing industry.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/6P1DGMq/Author-Talk-Series-Exploring-Science-Fiction-and-Fantasy.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Author Talk Series: Exploring Science Fiction and Fantasy</h1>
                        <p className="py-6">A series of author talks was organized, exploring the intricacies of science fiction and fantasy literature. Renowned authors such as Neil Gaiman, N.K. Jemisin, and Ted Chiang discussed their creative processes, world-building techniques, and the enduring appeal of speculative fiction.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/DDxd7Rv/Book-Launch-Event-Unveiling-the-Latest-Bestsellers.webp" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Book Launch Event: Unveiling the Latest Bestsellers</h1>
                        <p className="py-6">A high-profile book launch event was held to unveil the latest bestsellers from top authors. Attendees had the opportunity to mingle with bestselling authors, attend book signings, and get a first look at the most anticipated releases of the year.</p>
                    </div>
                </div>
            </div>
            <div className="hero h-full bg-orange-200 w-[450px] m-auto lg:w-full">
                <div className="hero-content flex-col lg:flex-row">
                    <img src="https://i.ibb.co/LJCHq8K/Writing-Workshop-Mastering-the-Art-of-Storytelling.jpg" className="max-w-sm rounded-lg shadow-2xl" />
                    <div>
                        <h1 className="text-5xl font-bold">Writing Workshop: Mastering the Art of Storytelling</h1>
                        <p className="py-6">Aspiring writers gathered for a writing workshop led by acclaimed authors and industry experts. The workshop covered various aspects of storytelling, including character development, plot structure, and narrative voice, providing attendees with valuable insights and practical advice to hone their craft.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Events;