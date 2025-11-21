import React from "react";
import Image from "next/image";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const GetInTouch = () => {
  return (
    <>
     
      <section className="w-full flex justify-center font-[Poppins]">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          
          <div className="flex flex-col">
            <p className="text-purple-300 text-sm font-medium mb-2">Featured Project</p>
            <h2 className="text-3xl font-bold text-white mb-6">Example Project</h2>

            <div className=  " secP text-white z-20  backdrop-blur-md p-4 rounded-lg   max-h-[165px]  max-w-[669px]">
              <p className="text-[#CCD6F6]">
                A web app for visualizing personalized Spotify data. View your top artists,
                tracks, recently played tracks, and detailed audio information. Create playlists
                from recommended tracks and more.
              </p>
            </div>

            <div className="icons mt-4">
              <img src="/vector.svg" alt="" className="bg-transparent" />
            </div>
          </div>

         
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-white/20">
              <Image
                src="/Screenshot.png"
                alt="Project Preview"
                width={568}
                height={354}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </section>


     
      <section className="w-full flex justify-center font-[Poppins] mt-20">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-10">

         
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden  border ">
              <Image
                src="/Screenshot.png"
                alt="Project Preview"
                width={568}
                height={354}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

         
          <div className="flex flex-col">
            <p className="text-purple-300 text-sm font-medium mb-2">Featured Project</p>
            <h2 className="text-3xl font-bold text-white mb-6">Example Project</h2>

            <div className="secP text-white z-20 bg-white/10 backdrop-blur-md p-4 rounded-lg max-h-[165px]   max-w-[669px]">
              <p className="text-[#CCD6F6]">
                A web app for visualizing personalized Spotify data. View your top artists,
                tracks, recently played tracks, and detailed audio information. Create playlists
                from recommended tracks and more.
              </p>
            </div>

            <div className="icons mt-4">
              <img src="/vector.svg" alt="" className="bg-transparent" />
            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default GetInTouch;
