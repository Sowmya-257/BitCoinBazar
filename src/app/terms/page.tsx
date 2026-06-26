import Link from "next/link";

export default function Terms() {
  const termsList = [
    {
      title: "Risk Notice",
      text: "Bitcoin is not backed or value-guaranteed by any financial institution; when purchasing Bitcoins, the customer assumes all risk that the Bitcoins may become worthless in value. Customers should research and consider the risks before purchasing any Bitcoins. The company makes absolutely no guarantee about the future value of the Bitcoins purchased."
    },
    {
      title: "Severability",
      text: "In the event any court shall declare any section or sections of this Agreement invalid or void, such declaration shall not invalidate the entire Agreement and all other paragraphs of the Agreement shall remain in full force and effect."
    },
    {
      title: "Customer Input Errors",
      text: "It is the sole responsibility of the customer to check the accuracy of information entered and saved on the website. Account details displayed on the order summary webpage will be the final transfer destination. In the case that this information is incorrect, and funds are transferred to an unintended destination, the company shall not reimburse the customer and shall not transfer additional funds. As such, customers must ensure the Bitcoin address and bank information they enter is completely correct."
    },
    {
      title: "Binding Agreement",
      text: "The terms and provisions of this Agreement are binding upon Your heirs, successors, assigns, and other representatives. This Agreement may be executed in counterparts, each of which shall be considered to be an original, but both of which constitute the same Agreement."
    },
    {
      title: "Expired Orders",
      text: "If the company receives payment for an order that has already expired, the company reserves the right to recalculate the Bitcoin exchange rate at the time of processing the transfer to the customer. This may result in the customer receiving fewer Bitcoins than the original ordered amount."
    },
    {
      title: "Choice of Law",
      text: "This Agreement, and its application and interpretation, shall be governed exclusively by the laws of the Province of British Columbia, Canada, without regard to its conflict of law rules. You consent to the exclusive jurisdiction of the federal and provincial courts located in or near Vancouver, British Columbia for any dispute arising under this Agreement."
    },
    {
      title: "Security Measures",
      text: "We have implemented security measures designed to secure your information from accidental loss and from unauthorized access, use, alteration, or disclosure. However, we cannot guarantee that unauthorized persons will never gain access to your information, and you acknowledge that you provide your information at your own risk, except as otherwise provided by applicable law."
    }
  ];

  return (
    <div>
      {/* Terms of Services Content */}
      <section className="section" style={{ padding: "160px 0 80px" }}>
        <div className="container" style={{ maxWidth: "850px" }}>
          
          <div className="section-header" style={{ marginBottom: "50px" }}>
            <span className="tag">LEGAL DISCLAIMER</span>
            <h2>Terms of <span>Services</span></h2>
          </div>

          <div className="card" style={{ display: "flex", flexDirection: "column", gap: "36px", padding: "48px" }}>
            {termsList.map((term, idx) => (
              <div key={idx} style={{ borderBottom: idx < termsList.length - 1 ? "1px solid var(--border-glass)" : "none", paddingBottom: idx < termsList.length - 1 ? "24px" : "0" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "800", marginBottom: "12px", color: "var(--color-primary)" }}>
                  {term.title}
                </h3>
                <p style={{ fontSize: "0.95rem", lineHeight: "1.7", color: "var(--text-muted)", margin: 0 }}>
                  {term.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
