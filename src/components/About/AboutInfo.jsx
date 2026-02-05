import React from 'react';
import './AboutInfo.css';

const AboutInfo = () => {
  return (
    <div className="about-info-container">
      {/* Museum Details Section */}
      <section className="museum-details">
        <div className="museum-frame">
          <p className="museum-text">
            The Sir Sahibzada Abdul Qayyum Museum of Archaeology & Ethnology at the University of Peshawar<br />
            This Museum was established in the year 1998, where Pakistan’s rich history comes to life.<br />
            The museum preserves valuable artifacts from prehistoric, historic, and ethnological periods, 
            allowing visitors to explore the stories of the past in a meaningful way.<br />
            Our project is proudly exhibited here as part of the student thesis showcase, 
            contributing to the learning and cultural experience of the museum..
          </p>
        </div>
      </section>

      {/* Sanghao Section */}
      <section className="sanghao-section">
        <div className="sanghao-header">
          <h2 className="sanghao-title">SANGHAO</h2>
          <p className="sanghao-subtitle">A Place of Ancient Roots</p>
        </div>

        <div className="sanghao-content">
          <div className="sanghao-images">
            <div className="image-stack">
              <img src="assets/images/unsplashd2w_1ljioq.png" alt="Sanghao Cave 1" className="cave-img img-1" />
              <img src="assets/images/unsplashd2w_1ljioq.png" alt="Sanghao Cave 2" className="cave-img img-2" />
            </div>
          </div>
          
          <div className="sanghao-text-block">
            <h3 className="overview-title">Overview of Sanghao</h3>
            <div className="overview-text">
                Sanghao is a small village in Khyber Pakhtunkhwa, Pakistan, 
                located between Buner and Mardan, about 21 miles from Mardan.
                <br />
                <br />
                Sanghao name comes from the word Sangha, meaning 
                “Monastery,” showing its Buddhist and Gandhara heritage.
                <br />
                <br />
                The area has rocky hills and small valleys, with farming 
                mostly depending on rainfall. Nearby is the famous 
                Sanghao Cave, which shows signs of ancient human life 
                and old settlements.
                <br />
                <br />
                The cave contains evidence of human activity from 
                different phases of the Stone Age.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutInfo;
