import React, { useEffect } from "react";
import Strategy from "./Strategy";
import { useLocation } from "react-router-dom";

function BusinessTransform() {
  const location = useLocation();
  useEffect(() => {
    
    setTimeout(() => {
      if (location.hash) {
        const element = document.getElementById(location.hash.substring(1)); 
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }, 100)
    
  }, [location]);
  const businessData = [
    {
      id: "strategy",
      heading: "Data & AI Strategy",
      para: [
        "Our Strategic Advisory service are designed to guide organizations in becoming AI-first enterprises by crafting tailored AI and data strategies that align with their specific business goals. In today’s digital landscape, having a well-defined AI strategy is crucial for maintaining a competitive edge, driving innovation, and achieving operational efficiencies.",
      ],
      direction: "normal",
      cardData: [
        {
          no: "01",
          name: "Data Strategy",
        },
        {
          no: "02",
          name: "Data Governance Framework",
        },
        {
          no: "03",
          name: "Data Architecture Roadmap",
        },
        {
          no: "04",
          name: "Talent and Data Culture Advisory",
        },
      ],
    },

    {
      id: "innovative",
      mainHeading: "Innovative",
      heading: "Data & AI Implementation Service",
      para: [
        "We focus on delivering customized projects that transform raw data into actionable insights and predictive models. Our expert team then designs and implements bespoke solutions, utilizing cutting-edge tools and models to optimize operations and uncover new growth opportunities. ",
      ],
      direction: "reverse",
      cardData: [
        {
          no: "01",
          name: "Business Use Cases",
        },
        {
          no: "02",
          name: "Data Migration",
        },
        {
          no: "03",
          name: "Data Engineering",
        },
        {
          no: "04",
          name: "Business Intelligence",
        },
        {
          no: "05",
          name: "Business Governance",
        },
      ],
    },

    {
      id: "efficient",
      mainHeading: "Efficient",
      heading: "AI Products",
      para: [
        "At SentientAI, we develop innovative AI products tailored to enhance revenues, improve customer experiences, increase operational efficiency, and manage risk more effectively.We focus on creating customer AI products that address the unique needs of individual businesses, offering a significant competitive advantage.",
      ],
      direction: "normal",
      cardData: [
        {
          no: "01",
          name: "Conversational Agents",
        },
        {
          no: "02",
          name: "Text Analytics",
        },
        {
          no: "03",
          name: "Prediction & Prescription",
        },
        {
          no: "04",
          name: "Translation & Transcription",
        },
        {
          no: "05",
          name: "Recommendations",
          
        },
      ],
    },

    {
      id: "scalable",
      mainHeading: "Scalable",
      heading: "Managed Services",
      para: [
        "Our Managed Services empower your organization to harness the full potential of your digital applications, data assets and artificial intelligence initiatives.We take the complexity out of managing application, data and AI infrastructure, allowing you to focus on innovation and business growth.",
      ],
      direction: "reverse",
      cardData: [
        {
          no: "01",
          name: "Proactive Monitoring",
        },
        {
          no: "02",
          name: "System & Application Maintenance",
        },
        {
          no: "03",
          name: "Staff Augementation",
        },
        {
          no: "04",
          name: "Strategic Guidance",
        },
      ],
    },

    {
      id: "seamless",
      mainHeading: "Seamless",
      heading: "Digital Transformation",
      para: [
        "Our boutique firm enhances banking technology by providing comprehensive assessments, strategic designs, and agile implementations tailored for future industry demands. we assist in aligning technological advancements with business goals top improve efficiency, enhance experiences, and ensure compliance.",
      ],
      direction: "normal",
      cardData: [
        {
          no: "01",
          name: "Technology Modernization",
        },
        {
          no: "02",
          name: "Process Automation",
        },
        {
          no: "03",
          name: "Cybersecurity & Compliance",
        },
        {
          no: "04",
          name: "Enterprise Architecture Alignment",
        },
      ],
    },
    {
      id: "cutting",
      mainHeading: "Cutting-edge",
      heading: "Sentiet Talent Forge",
      para: [
        "Our talent forge service are dedicated to aligning an organization’s workforce with the skills necessary to fully harness AI and data. We believe that the success of AI initiatives heavily depends on the proficiency of the people who use these technologies.",
        "To maximize the return on AI investments, we offer customization training Programs, workshops, and hands-on sessions aimed at upskilling employees and fostering a culture of continuous learning. Additionally, we help establish internal AI center of excellence, ensuring that organizations not only adopt AI but continue  to innovate and grow with it.",
      ],
      direction: "reverse",
      cardData: [
        {
          no: "01",
          name: "AI Elevate (Online Training Program)",
        },
        {
          no: "02",
          name: "AI Masterclass",
        },
      ],
    },
  ];
  return (
    <section className="my-20">
      {businessData.map((item, index) => (
        <Strategy key={index} data={item} id={item.id} />
      ))}
    </section>
  );
}

export default BusinessTransform;
