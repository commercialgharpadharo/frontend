import Head from "next/head";
import Image from "next/image";
import React from "react";

const Page = () => {
  const teamMembers = [
    {
      name: "Shubham Chamoli",
      role: "Technical",
      imgSrc: "/assets/team/shubham.jpg",
      alt: "Shubham Chamoli",
    },
    {
      name: "JVivek",
      role: "Intern",
      imgSrc: "/assets/team/Vivek.jpg",
      alt: "Joseph Avatar",
    },
    {
      name: "Dixit",
      role: "Intern",
      imgSrc: "/assets/team/Dixit.jpg",
      alt: "Sofia Avatar",
    },
  ];

  const founder = [
    {
      name: "Kumar Anshuman",
      role: "CEO/Co-founder",
      imgSrc: "/assets/team/anshuman.png",
      alt: "Bonnie Avatar",
    },
    {
      name: "Ram Parmar",
      role: "CMO/Co-founder",
      imgSrc: "/assets/team/ram.png",
      alt: "Helene Avatar",
    },
  ];

  return (
    <div className="w-screen h-full mt-32">
      <Head>
        <title>About Us - Gharpadharo</title>
        <meta
          name="description"
          content="Meet the passionate and dedicated team members who have worked tirelessly to bring this platform to life. From engineers to designers, everyone has been instrumental in shaping Gharpadharo into what it is today."
        />
      </Head>
      <div className="flex flex-col justify-center items-center gap-5 p-10">
        <h1 className="text-4xl font-bold">Our Company</h1>
        <p className="text-center lg:w-1/2 px-10 lg:px-0">
          Your trusted platform for seamless room renting. Whether you&apos;re a
          tenant looking for the perfect place or a host wanting to connect with
          reliable renters, Gharpadharo simplifies the journey..
        </p>
      </div>
      <section className="bg-white ">
        <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-6">
          <div className="mx-auto mb-8 max-w-screen-sm lg:mb-16">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 ">
              Founders
            </h2>
            <p className="font-light text-gray-500 sm:text-xl ">
              Meet the two passionate individuals who founded Gharpadharo with a
              mission to make room renting seamless and enjoyable for everyone.
            </p>
          </div>
          <div className="flex flex-col lg:flex-row gap-10 justify-center items-center">
            {founder.map((member, index) => (
              <div
                key={index}
                className="text-center text-gray-500 dark:text-gray-400 flex flex-col gap-1"
              >
                <div className="flex justify-center items-center w-52 h-64 rounded-xl overflow-hidden">
                  <Image
                    className="w-full h-full "
                    width={100}
                    height={100}
                    src={member.imgSrc}
                    alt={member.alt}
                  />
                </div>

                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 ">
                  <a href="#">{member.name}</a>
                </h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white ">
        <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-6">
          <div className="mx-auto mb-8 max-w-screen-sm lg:mb-16">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 ">
              Our team
            </h2>
            <p className="font-light text-gray-500 sm:text-xl ">
              Meet the passionate and dedicated team members who have worked
              tirelessly to bring this platform to life. From engineers to
              designers, everyone has been instrumental in shaping Gharpadharo
              into what it is today.
            </p>
          </div>
          <div className="grid gap-8 lg:gap-16 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="text-center text-gray-500 dark:text-gray-400"
              >
                <img
                  className="mx-auto mb-4 w-36 h-36 rounded-full"
                  src={member.imgSrc}
                  alt={member.alt}
                />
                <h3 className="mb-1 text-2xl font-bold tracking-tight text-gray-900 ">
                  <a href="#">{member.name}</a>
                </h3>
                <p>{member.role}</p>
               
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;

