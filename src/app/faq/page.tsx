"use client";

import { useState } from "react";
import Link from "next/link";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "What is Bitcoin?",
      answer: "Bitcoin is a form of digital currency which is based on an open source code that was created and is held electronically. Bitcoin is a decentralized form of currency, meaning that it does not belong to any government and is not controlled by anyone."
    },
    {
      question: "Who Developed Bitcoin?",
      answer: "The original Bitcoin code was designed by Satoshi Nakamoto under MIT open source credentials. In 2008 Nakamoto outlined the idea behind Bitcoin in his White Paper, which scientifically described how the cryptocurrency would function. Bitcoin is the first successful digital currency designed with trust in cryptography over central authorities. Satoshi left the Bitcoin code in the hands of developers and the community in 2010. Thus far, hundreds of developers have added to the core code throughout the years."
    },
    {
      question: "What is Bitcoin Mining?",
      answer: "Bitcoin mining is analogous to the mining of gold, but in digital form. The process involves specialized computers solving algorithmic equations or hash functions. These problems help miners confirm blocks of transactions held within the network. Bitcoin mining provides a reward for miners by paying out in Bitcoin. In turn, miners confirm transactions on the blockchain. Miners introduce new Bitcoin into the network and secure the system. They are also rewarded network fees; when the last bitcoin is found, mining rewards will transition purely to fee incentives."
    },
    {
      question: "Is Bitcoin Used For Illegal Activities?",
      answer: "This is a controversial topic. Because of the freedom and the degree of privacy that the use of Bitcoin offers, some users initially turned to it for illicit transactions. However, the public and traceable nature of the blockchain makes it less anonymous than cash, and law enforcement agencies are highly skilled at tracking illicit flows. At Bitcoin Bazaar, we enforce strict AML (Anti-Money Laundering) checks to guarantee compliance."
    },
    {
      question: "Can Bitcoin Be Regulated In Any Way?",
      answer: "Bitcoin itself cannot be controlled or shut down because it is decentralized. However, exchanges, brokerages, and point-of-sale services (like Bitcoin Bazaar) can be regulated by local financial authorities (e.g., FINTRAC in Canada) to prevent illegal usage and ensure consumer safety."
    },
    {
      question: "Is Bitcoin anonymous?",
      answer: "Participants in Bitcoin transactions are identified by public addresses – those are the long strings of around 30 characters you see in a person's Bitcoin address. While names are not attached to these addresses, all transactions are recorded publicly and permanently on the blockchain, making Bitcoin pseudonymous rather than completely anonymous."
    },
    {
      question: "How Can I Sell Bitcoins?",
      answer: "Bitcoins can be sold locally at physical exchange desks like Bitcoin Bazaar, online via exchange networks, using two-way Bitcoin Teller Machines (BTMs), or by purchasing goods directly. If you want a fast, secure cash-out with assistance, book an appointment to sell your Bitcoin at our Port Coquitlam location."
    }
  ];

  const toggleFAQ = (idx: number) => {
    setActiveIndex(activeIndex === idx ? null : idx);
  };

  return (
    <div>
      {/* Accordion FAQ Grid */}
      <section className="section" style={{ padding: "160px 0 80px" }}>
        <div className="container" style={{ maxWidth: "850px" }}>
          
          <div className="section-header" style={{ marginBottom: "50px" }}>
            <span className="tag">QUESTIONS & ANSWERS</span>
            <h2>Frequently Asked <span>Questions</span></h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div key={idx} className={`faq-item ${isOpen ? "active" : ""}`}>
                  <div className="faq-question" onClick={() => toggleFAQ(idx)}>
                    <span>{faq.question}</span>
                    <span className="faq-icon">{isOpen ? "▲" : "▼"}</span>
                  </div>
                  <div className="faq-answer">
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
