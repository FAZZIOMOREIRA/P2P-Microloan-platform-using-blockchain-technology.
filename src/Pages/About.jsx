// src/Pages/About.jsx
import React from "react";

export default function About() {
  return (
    <div className="about">

      {/* Peer-to-Peer Learning */}
      <section className="about-section">
        <div className="about-text">
          <h1>Peer-to-Peer Lending</h1>
          <p>
           LENDLEDGER connects borrowers and lenders directly, offering a simple, secure, 
           and transparent way to access and invest money. Our platform empowers individuals and 
           small businesses with fair rates and flexible terms, while giving lenders attractive 
           returns. With trust and technology at our core, we make peer-to-peer lending easy, 
           safe, and rewarding for everyone.
          </p>
        </div>
      </section>

      {/* Innovation */}
      <section className="about-section">
        <div className="about-text">
          <h2>Innovation</h2>
          <p>
           Smart contract blockchains enable self-executing agreements without intermediaries, 
           making transactions faster, cheaper, and more secure. They power innovations like 
           decentralized finance (DeFi), tokenized assets, and automated governance, 
           transforming traditional systems into transparent, trustless networks.
          </p>
        </div>
      </section>

      {/* Team Collaboration */}
      <section className="about-section">
        <div className="about-text">
          <h2>Team Collaboration</h2>
          <p>
            Collaboration is at the heart of everything we do. Together, we are
            stronger, smarter, and more capable of achieving lasting impact.
          </p>
        </div>
        <div className="about-image">
          <img src="/images/Team.jpg" alt="Team Group" />
        </div>
      </section>

      {/* Individual Members */}
      <section className="about-members">
        <div className="member">
          <div className="member-text">
            <h3>SCRUM MASTER</h3>
            <p>
              A Scrum Master is a facilitator and coach for Agile teams. He ensures that Scrum 
              practices are followed, removes obstacles that slow the team down, and fosters 
              collaboration and continuous improvement. His goal is to help the team work 
              efficiently, deliver value consistently, and maintain a healthy, productive workflow.
            </p>
          </div>
          <div className="member-image">
            <img src="/images/Lil.jpg" alt="Scrum Master" />
          </div>
        </div>

        <div className="member">
          <div className="member-text">
            <h3>PRODUCT OWNER</h3>
            <p>
              A Product Owner is responsible for defining and prioritizing the product backlog. 
              He represents the customer’s voice, ensures the team builds the right features, 
              and maximizes the product’s value by aligning development with business goals.
            </p>
          </div>
          <div className="member-image">
            <img src="/images/Parfait.jpg" alt="Product owner" />
          </div>
        </div>

        <div className="member">
          <div className="member-text">
            <h3>CTO</h3>
            <p>
              A CTO is the strategic leader of a company’s technology direction. She oversees 
              the development and implementation of tech solutions, drives innovation, and 
              ensures that technology supports the company’s business goals. Her role bridges 
              technical expertise and business strategy to deliver sustainable growth.
            </p>
          </div>
          <div className="member-image">
            <img src="/images/Soft.jpg" alt="CTO" />
          </div>
        </div>

        <div className="member">
          <div className="member-text">
            <h3>Member(FRONTEND DEVELOPER)</h3>
            <p>
              A Front-End Developer is responsible for building the user interface of 
              applications. He turns designs into interactive, responsive, and user-friendly 
              web pages, ensuring a seamless experience for users while collaborating with 
              designers and back-end developers.
            </p>
          </div>
          <div className="member-image">
            <img src="/images/Bruno.jpg" alt="Member(Frontend Developer)" />
          </div>
        </div>

        <div className="member">
          <div className="member-text">
            <h3>Member 5</h3>
            <p>
              ...
              
              
            </p>
          </div>
          <div className="member-image">
            <img src="/images/About.jpg" alt="Member" />
          </div>
        </div>
      </section>
    </div>
  );
}
