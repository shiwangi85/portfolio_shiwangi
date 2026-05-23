import React from 'react'
import { Button } from '../ui/button'
import { Code2, Tv2, Languages } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const Hobbies = () => {
    const image = "/images/hobbies.png"
    return (
        <div className="w-full h-min-screen lg:p-30 p-5 pt-30 bg-[#1a1a2e] text-white pl-10 pr-10">
            <div id="hobbies" className="relative w-full rounded-lg overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent opacity-90 rounded-lg"></div>
                <img
                    src={image}
                    alt=""
                    className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover rounded-lg"
                />
                <div className="absolute inset-0 flex flex-col justify-center items-start px-5 sm:px-10">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">My Hobbies</h1>
                    <p className="max-w-lg leading-relaxed text-sm sm:text-base md:text-lg">
                        I'm someone who loves{' '}
                        <span className="font-semibold">exploring tech</span> — from gadgets to the
                        latest in software, I'm always curious about how things work 🖥️.
                        When I'm not geeking out, you'll find me binge-watching{' '}
                        <span className="font-semibold">Korean dramas</span> 🎬 or practicing my{' '}
                        <span className="font-semibold">German</span> one word at a time 🇩🇪.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-3">
                        <Button type="button" className="bg-[#6e40c9] p-5 text-white shadow-lg hover:cursor-pointer hover:bg-[#6e40c9] hover:shadow-xl hover:translate-y-[-3px]">
                            <Code2 />
                            <span>Tech Stuff</span>
                        </Button>
                        <Button type="button" className="bg-[#e91e8c] p-5 text-white shadow-lg hover:cursor-pointer hover:bg-[#e91e8c] hover:shadow-xl hover:translate-y-[-3px]">
                            <Tv2 />
                            <span>K-Dramas</span>
                        </Button>
                        <Button type="button" className="bg-[#2e7d32] p-5 text-white shadow-lg hover:cursor-pointer hover:bg-[#2e7d32] hover:shadow-xl hover:translate-y-[-3px]">
                            <Languages />
                            <span>Learning German</span>
                        </Button>
                    </div>
                </div>
            </div>

            <div className="text-[#8B8FAF] mt-10 border-t border-[#8B8FAF]/30 pt-6 pb-4 text-sm flex flex-col justify-center items-center">
                <p className="mb-2">
                    © {new Date().getFullYear()} Shiwangi. All rights reserved.
                </p>
                <div className="mt-3">
                    <p>Hope you learnt something about me 😊</p>
                </div>
                <div className="flex mt-8 space-x-5 items-center justify-center">
                    <a href="https://github.com/shiwangi85" target="_blank" rel="noopener noreferrer">
                        <FaGithub className="w-7 h-7 hover:cursor-pointer hover:text-[#6e40c9] transition-colors" />
                    </a>
                    <a href="https://www.linkedin.com/in/shiwangi-s-15b278259/" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin className="w-7 h-7 hover:cursor-pointer hover:text-[#6e40c9] transition-colors" />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Hobbies