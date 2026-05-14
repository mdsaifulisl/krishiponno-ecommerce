import React from 'react';
import { FaTruck, FaShieldAlt, FaHeadset, FaHandHoldingUsd } from 'react-icons/fa';


const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      icon: <FaTruck />,
      title: "ফ্রি ডেলিভারি",
      description: "৳৯৯৯ এর বেশি অর্ডারে সারা দেশে ফ্রি ডেলিভারি।"
    },
    {
      id: 2,
      icon: <FaShieldAlt />,
      title: "১০০% আসল পণ্য",
      description: "সরাসরি কৃষকের ঘর ও অনুমোদিত সোর্স থেকে সংগৃহীত।"
    },
    {
      id: 3,
      icon: <FaHeadset />,
      title: "২৪/৭ কাস্টমার সাপোর্ট",
      description: "যেকোনো প্রয়োজনে আমাদের টিম আছে আপনার পাশে।"
    },
    {
      id: 4,
      icon: <FaHandHoldingUsd />,
      title: "ক্যাশ অন ডেলিভারি",
      description: "পণ্য হাতে পেয়ে চেক করে মূল্য পরিশোধের সুবিধা।"
    }
  ];

  return (
    <section className="why-choose-us py-5">
      <div className="container">
        <div className="row g-3 g-lg-4">
          {features.map((item) => (
            <div className="col-6 col-md-3" key={item.id}>
              <div className="feature-card text-center p-4">
                <div className="feature-icon-wrapper mb-3">
                  {item.icon}
                </div>
                <h5 className="feature-title">{item.title}</h5>
                <p className="feature-desc mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;