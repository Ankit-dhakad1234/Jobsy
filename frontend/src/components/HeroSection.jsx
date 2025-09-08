import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className="text-center py-16">
            <div className="flex flex-col gap-6">
                <span className="mx-auto px-5 py-2 rounded-full bg-gray-100 text-gray-800 font-medium text-sm shadow-sm">
                    🚀 Empowering Your Career Journey
                </span>

                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                    <TypeAnimation
                        sequence={[
                            "Find Your Dream Job",
                            2000,
                            "Apply with Confidence",
                            2000,
                            "Start Your Career Journey",
                            2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        className="text-[#6A38C2]"
                    />
                </h1>

                <p className="text-gray-600 max-w-xl mx-auto text-lg">
                    Discover opportunities that match your skills and passion.  
                    Search, Apply, and Take the next step in your career today.
                </p>

                <div className="flex w-[90%] md:w-[45%] shadow-lg border border-gray-200 pl-4 rounded-full items-center gap-4 mx-auto">
                    <input
                        type="text"
                        placeholder="🔍 Search jobs by title, skills or company..."
                        onChange={(e) => setQuery(e.target.value)}
                        className="outline-none border-none w-full py-3 text-gray-700 placeholder-gray-400"
                    />
                    <Button 
                        onClick={searchJobHandler} 
                        className="rounded-r-full bg-[#6A38C2] hover:bg-[#5b2fa3] px-6 py-6"
                    >
                        <Search className="h-5 w-5 text-white" />
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default HeroSection
