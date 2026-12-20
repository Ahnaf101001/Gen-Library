import { useContext, useEffect } from "react";
import Banner from "./Banner";
import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import { AuthContext } from "../../authproviders/AuthProvider";
import Category from "./Category";

const Home = () => {

    useEffect(() => {
        document.title = "GL | Home"
    }, []);

    const authInfo = useContext(AuthContext);
    console.log(authInfo);

    return (
        <div>
            <Banner></Banner>
            <div className="grid lg:grid md:flex md:flex-col lg:grid-cols-4 gap-4">
                <div className="col-span-1 md:w-[700px] md:mx-auto lg:w-full w-full ml-[20px] lg:mx-auto">
                    <LeftSide></LeftSide>
                </div>
                <div className="col-span-2 w-[450px] m-auto lg:w-full md:w-[650px]">
                    <Category></Category>
                </div>
                <div className="col-span-1 md:w-[700px] md:mx-auto lg:w-full w-full ml-[20px] lg:mx-auto">
                    <RightSide></RightSide>
                </div>
            </div>
        </div>
    );
};

export default Home;