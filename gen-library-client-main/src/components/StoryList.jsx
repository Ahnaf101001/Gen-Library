import PropTypes from "prop-types";

const StoryList = ({ stories }) => (
    <div className="space-y-5">
        {stories.map(({ title, text, image }) => (
            <article key={title} className="glass-card grid overflow-hidden sm:grid-cols-[14rem_1fr] lg:grid-cols-[18rem_1fr]">
                <img src={image} alt="" loading="lazy" className="h-52 w-full object-cover sm:h-full sm:max-h-64" />
                <div className="self-center p-5 sm:p-8">
                    <h2 className="text-2xl sm:text-3xl">{title}</h2>
                    <p className="mt-3 max-w-[65ch] leading-relaxed text-base-content/85">{text}</p>
                </div>
            </article>
        ))}
    </div>
);

StoryList.propTypes = {
    stories: PropTypes.arrayOf(PropTypes.shape({
        title: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired,
    })).isRequired,
};

export default StoryList;
