import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import html2pdf from "html2pdf.js"; // 👈 New Import for PDF generation

function Letter() {
  if (sessionStorage.length === 0 || !sessionStorage.userData) {
    window.location = "/";
    return null;
  }

  const sessData = JSON.parse(sessionStorage.userData);
  const [readonly, setReadonly] = useState(false);

  // --- Utility to convert image URL to Base64 ---
  const getBase64Image = (url, callback) => {
    const img = new Image();
    img.crossOrigin = "anonymous"; // Important for CORS
    img.onload = function () {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      const dataURL = canvas.toDataURL("image/png");
      callback(dataURL);
    };
    // This line might fail in some development environments if the image isn't accessible
    // It's best practice to host the logo on a public path or use a static import.
    img.src = url;
  };
  // ---------------------------------------------

  // --- Updated handleDownload function for PDF generation ---
  const handleDownload = () => {
    try {
      const { fullname, email, specialization, joining_date } = sessData;
      if (!fullname || !specialization || !joining_date) {
        console.error("Missing required user data for offer letter.");
        return;
      }

      const joinDate = new Date(joining_date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const today = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });

      // Get Base64 image data for embedding in PDF HTML
      getBase64Image("/images/mainlogo.png", (base64Logo) => {
        const letterHtml = `
          <!DOCTYPE html>
          <html lang="en">
          <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Offer Letter - BuildUp Bootcamp</title>
              <style>
                  /* Base styles */
                  body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
                  .page { 
                      width: 8.5in; 
                      min-height: 11in; 
                      margin: 0 auto; 
                      padding: 1in; 
                      padding-top: 0.5in;
                      padding-bottom: 0.5in;
                      background-color: white; 
                      position: relative;
                      box-sizing: border-box;
                  }

                  /* Header & Footer Layout */
                  .top-border {
                    position: absolute;
                    top: 0;
                    right: 0;
                    width: 45%;
                    height: 10px;
                    background: linear-gradient(to right, #E5582E, #782B8D); /* Orange to Purple Gradient */
                    
                  }
                  .top-bordersecond {
                    position: absolute;
                    top: 3px;
                    right:0;
                    margin-top:10px;
                    width: 45%;
                    height: 2px;
                    background: linear-gradient(to right, #782B8D);

                  }
                  .header-content { 
                      display: flex; 
                      justify-content: space-between; 
                      align-items: flex-start; 
                      margin-bottom: 40px; 
                  }
                 .contact-info { text-align: right; font-size: 10pt; color: #e91e63; }
                  img.logo { 
                      height: 80px;
                      width: 250px; /* Adjusted size to match the image */
                  }
                   
                   .footer-bars {
                    position: absolute;
                    bottom:10px;
                  
                    left: 0;
                    width: 100%;
                    height: 25px; /* Adjust height as needed */
                    background: linear-gradient(to right,  #E5582E, #8c3ba3ff); /* Purple to Orange Gradient */
                  }
                  .footer-bar {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    height: 25px; /* Adjust height as needed */
                    background: linear-gradient(to right, #782B8D); /* Purple to Orange Gradient */
                  }

                .contact-info-container {
                      position: absolute;
                       bottom: 40px;
                        right: 1in; /* Aligned with right padding */
                      margin-bottom:30px;
                       text-align: right; 
                      font-size: 15px; 
                     color: #333; /* Default text color */
                      z-index: 10; /* Ensure it appears above the footer bars */
                   }

                    .contact-item i {
                     color: #800080; /* Purple color for icons */
                     font-size: 15px;
                   width: 25px; /* Fixed width for consistent alignment */
                    text-align: center;
                    margin-left: 10px; /* Spacing between text and icon */
                        }
                  .address-icon { font-size: 14pt; } /* Slightly larger for the address icon */

                  /* Letter Content Styling */
                  .date { text-align: right; margin-bottom: 30px; margin-top: 50px; }
                  .recipient-info { margin-bottom: 30px; }
                  .recipient-info p { margin: 5px 0; }
                  .subject { font-weight: bold; margin: 25px 0 15px 0; color: #333; font-size: 1.1em; }
                  .body-content p { margin-bottom: 15px; text-align: justify; }
                  .closing { margin-top: 50px; }
                  .signature-text { margin-top: 10px; width: 250px; padding-top: 5px; font-size: 10pt; }
                  .signature { font-family: 'Times New Roman', serif; font-style: italic; font-size: 28px; color: #E5582E; margin-top: 5px; line-height: 1; } /* Orange signature color */
              </style>
          </head>
          <body>
              <div class="page">
                  <div class="top-border"></div>
                   <div class="top-bordersecond"></div>
                  <div class="header-content">
                      <img class="logo" src="${base64Logo}" alt="BuildUp Bootcamp Logo" />
                      </div>

                  <div class="date">${today}</div>

                  <div class="recipient-info">
                      <p>To,</p>
                      <p><strong>${fullname}</strong></p>
                      <p>${specialization} Candidate</p>
                      <p>Email: ${email}</p>
                  </div>

                  <div class="subject">Subject: Offer of Employment - ${specialization} at BuildUp Bootcamp</div>

                  <div class="body-content">
                      <p>Dear ${fullname},</p>
                      <p>Following your successful completion of the interview process, **BuildUp Bootcamp** is pleased to offer you the position of **${specialization}** (Trainee).</p>
                      <p>Your official date of joining is **${joinDate}**. We anticipate great contributions from you.</p>
                      <p>The compensation and benefits details will be shared on your joining date.</p>
                      <p>Please confirm your acceptance within five (5) business days.</p>
                      <p>Should you have any questions, please do not hesitate to contact us.</p>
                  </div>

                  <div class="closing">
                      <p>Sincerely,</p>
                      <div class="signature">Juliana Silva</div>
                      <div class="signature-text">
                          <p>HR Coordinator, BuildUp Bootcamp</p>
                      </div>
                  </div>
             <div class="contact-info-container">
                <div class="contact-item">
                    +91 8810767726 <i class="fa-solid fa-mobile-screen"></i>
                </div>
                <div class="contact-item">
                    admin@buildupbootcamp.com <i class="fa-regular fa-envelope"></i>
                </div>
                <div class="contact-item">
                    www.buildupbootcamp.com <i class="fa-solid fa-globe"></i>
                </div>
                <div class="contact-item">
                    Levana Cyber Heights, Vibhuti Khand, Gomti Nagar - Lucknow 226010 <i class="fa-solid fa-location-dot"></i>
                </div>
            </div>
                  <div class="footer-bars"></div>
                  <div class="footer-bar"></div>
              </div>
          </body>
          </html>
        `;

        // Configure and run html2pdf
        const filename = `Offer_Letter_${fullname.replace(/\s/g, "_")}.pdf`;

        const opt = {
          margin: 0, // Margin is set on the container class in CSS
          filename: filename,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2, logging: true, dpi: 192, letterRendering: true },
          jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
        };

        // Create a temporary element to render the HTML for conversion
        const element = document.createElement('div');
        element.innerHTML = letterHtml;
        
        // Generate and download the PDF
        html2pdf().from(element).set(opt).save();

      });
    } catch (error) {
      console.error("Error generating offer letter:", error);
    }
  };
  // ------------------------------------------------------------------

  useEffect(() => {
    if (sessData.step >= 6) setReadonly(true);

    const duration = 2 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();

    const interval = setInterval(() => {
      confetti({
        particleCount: 15,
        spread: 60,
        startVelocity: 35,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
      });
    }, 1200);
    return () => clearInterval(interval);
  }, [sessData.step]);

  return (
    <div className="flex justify-center items-center px-4 sm:px-6 lg:px-8">
      {/* Floating Balloons */}
      <div className="absolute top-0 w-full flex justify-around z-10">
        <div className="balloon">🎈</div>
        <div className="balloon delay-1">🎈</div>
        <div className="balloon delay-2">🎈</div>
        <div className="balloon">🎈</div>
        <div className="balloon delay-1">🎈</div>
        <div className="balloon delay-2">🎈</div>
      </div>

      {/* Main Card */}
      <div className="flex justify-center items-center px-4 sm:px-6 lg:px-8">
        <div className="bg-white text-black w-full max-w-2xl rounded-2xl shadow-2xl text-center p-6 sm:p-8 md:p-10 space-y-4 sm:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            🎉 Offer Letter
          </h2>

          <div className="border p-6 rounded-xl bg-gray-100 shadow-inner">
            {(sessData.payment_pending.length > 0 && sessData.payment_pending[0].pending_amount === 0) ?
            <>
            <h3 className="font-bold text-xl sm:text-2xl md:text-3xl text-gray-900 mb-2 animate-bounce-in">
              Congratulations!
            </h3>
            <p className="text-sm sm:text-base md:text-lg text-gray-700">
              You have successfully completed all steps.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-800 font-medium">
              Your offer letter is ready 🚀
            </p>
            </>
            : (

            <p className="text-sm sm:text-base md:text-lg text-red-700">
              Kindly pay your pending fee. You can download your Offer Letter after the complete payment.
            </p>
            )}
          </div>

          {/* Download Button */}
          {(sessData.payment_pending.length > 0 && sessData.payment_pending[0].pending_amount === 0 &&
          <a
            className="inline-block bg-orange-600 hover:bg-orange-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold shadow-lg hover:shadow-2xl transition duration-300"
            onClick={handleDownload}
            // Note: The download attribute is no longer needed since html2pdf handles the save.
          >
            ⬇️ Download Offer Letter
          </a>
          )}
        </div>
      </div>


      {/* Balloon Animation CSS */}
      <style>
        {`
          .balloon {
            font-size: 40px;
            animation: float 6s ease-in-out infinite;
          }
          .delay-1 {
            animation-delay: 2s;
          }
          .delay-2 {
            animation-delay: 4s;
          }
          @keyframes float {
            0% { transform: translateY(100vh); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(-20vh); opacity: 0; }
          }

          /* Bounce-in for Congratulations */
          .animate-bounce-in {
            display: inline-block;
            animation: bounceIn 1.2s ease forwards;
          }

          @keyframes bounceIn {
            0% {
              transform: scale(0.3);
              opacity: 0;
            }
            50% {
              transform: scale(1.1);
              opacity: 1;
            }
            70% {
              transform: scale(0.9);
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}

export default Letter;