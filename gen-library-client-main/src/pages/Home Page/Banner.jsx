
const Banner = () => {
    return (
        <div className="carousel w-full mb-[100px]">
            <div id="slide1" className="carousel-item relative w-full">
                <div className="hero lg:min-h-screen md:min-h-screen h-[450px]" style={{ backgroundImage: 'url(https://i.ibb.co/CWhLtt8/writer.jpg)' }}>
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-center text-neutral-content">
                        <div className="text-orange-500">
                            <h1 className="mb-5 lg:text-7xl md:text-7xl text-3xl font-bold">Hello there</h1>
                            <h1 className="mb-5 lg:text-7xl md:text-7xl text-3xl font-bold">Welcome to Gen Library</h1>
                            <p className="mb-5 lg:text-xl md:text-xl text-md">Welcome to Gen Library, where knowledge knows no bounds. Step into a world where stories come alive, and imagination finds its sanctuary. Explore endless shelves filled with the wisdom of ages past and the dreams of tomorrow. Let curiosity be your guide as you embark on a journey through the realms of literature and discovery at Gen Library.</p>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide4" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide2" className="carousel-item relative w-full">
                <div className="hero lg:min-h-screen md:min-h-screen h-[450px]" style={{ backgroundImage: 'url(https://i.ibb.co/zfy6jqD/books-placed-leaves-autumn-forest.jpg)' }}>
                    <div className="hero-overlay bg-opacity-60"></div>
                    <div className="hero-content text-center text-neutral-content">
                        <div className="">
                            <h1 className="mb-5 lg:text-7xl md:text-7xl  text-3xl font-bold">Create your own world!!!</h1>
                            <p className="mb-5 lg:text-xl md:text-xl text-md">Create your own world!!! Dive into the pages of boundless imagination, where every book is a portal to a new realm waiting to be shaped by your mind. With each turn of the page, forge landscapes of fantasy, characters of depth, and adventures untold. Let the power of storytelling awaken the architect within you as you craft worlds beyond the limits of reality.</p>
                        </div>
                    </div>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>
            <div id="slide3" className="carousel-item relative w-full">
                <div className="hero lg:min-h-screen md:min-h-screen h-[450px]" style={{ backgroundImage: 'url(https://i.ibb.co/K7RSp2h/6840864.jpg)' }}>
                </div>
                <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Banner;