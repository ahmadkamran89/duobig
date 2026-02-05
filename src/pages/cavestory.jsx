import React from "react";
import Navbar from "../components/Navbar";

const CaveStory = () => {
  const sections = [
    {
      id: "section-1",
      background: "linear-gradient(180deg, rgba(137, 99, 54, 1) 0%, rgba(57, 29, 23, 1) 56%, rgba(22, 5, 1, 1) 100%)",
      poster: "assets/images/p1.jpg",
      title: "CAVE STORY",
      showTitle: true
    },
    {
      id: "section-2",
      background: "linear-gradient(180deg, rgba(22, 5, 1, 1) 0%, rgba(57, 29, 23, 1) 44%, rgba(137, 99, 54, 1) 100%)",
      poster: "assets/images/p2.jpg",
    },
    {
      id: "section-3",
      background: "linear-gradient(180deg, rgba(137, 99, 54, 1) 0%, rgba(57, 29, 23, 1) 56%, rgba(22, 5, 1, 1) 100%)",
      poster: "assets/images/p3.jpg",
    },
    {
      id: "section-4",
      background: "linear-gradient(180deg, rgba(22, 5, 1, 1) 0%, rgba(57, 29, 23, 1) 44%, rgba(137, 99, 54, 1) 100%)",
      poster: "assets/images/p4.jpg",
    },
    {
      id: "section-5",
      background: "linear-gradient(180deg, rgba(137, 99, 54, 1) 0%, rgba(57, 29, 23, 1) 56%, rgba(22, 5, 1, 1) 100%)",
      poster: "assets/images/p5.jpg",
    },
    {
      id: "section-6",
      background: "linear-gradient(180deg, rgba(22, 5, 1, 1) 0%, rgba(57, 29, 23, 1) 44%, rgba(137, 99, 54, 1) 100%)",
      poster: "assets/images/p6.jpg",
    },
    {
      id: "section-7",
      background: "linear-gradient(180deg, rgba(137, 99, 54, 1) 0%, rgba(57, 29, 23, 1) 56%, rgba(22, 5, 1, 1) 100%)",
      poster: "assets/images/p7.jpg",
    },
    {
      id: "section-8",
      background: "linear-gradient(180deg, rgba(22, 5, 1, 1) 0%, rgba(57, 29, 23, 1) 44%, rgba(137, 99, 54, 1) 100%)",
      poster: "assets/images/p8.jpg",
    }
  ];

  return (
    <div style={{ background: "#2B0B00", minHeight: "100vh" }}>
      <Navbar />
      <main style={{ width: "100%" }}>
        {/* Top Heading Section */}
        <section
          style={{
            paddingTop: "120px",
            paddingBottom: "40px",
            textAlign: "center",
            background: sections[0].background,
            width: "100%"
          }}
        >
          <h1
            style={{
              fontFamily: "Cave-Stone",
              fontSize: "80px",
              color: "white",
              margin: 0,
              textTransform: "capitalize",
              letterSpacing: "-1px",
              textShadow: "0 4px 15px rgba(0,0,0,0.6)"
            }}
          >
            CAVE STORY
          </h1>
        </section>

        {sections.map((section, index) => (
          <section
            key={section.id}
            style={{
              height: "100vh",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: section.background,
              position: "relative",
              overflow: "hidden"
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                backgroundImage: `url(${section.poster})`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                zIndex: 5,
                transition: "transform 0.5s ease"
              }}
              className="poster-image"
            />
          </section>
        ))}
      </main>

      <style>
        {`
          @font-face {
            font-family: 'Cave-Stone';
            src: url('/fonts/Cave-Stone.ttf') format('truetype');
          }

          section {
            padding: 0;
            margin: 0;
          }

          .poster-image:hover {
            transform: scale(1.01);
          }

          body {
            margin: 0;
            padding: 0;
            overflow-x: hidden;
            background: #2B0B00;
          }

          /* Smooth scroll if supported */
          html {
            scroll-behavior: smooth;
          }
        `}
      </style>
    </div>
  );
};

export default CaveStory;
