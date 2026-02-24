import React from "react";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  LinkedinShareButton, 
  TelegramShareButton,
  RedditShareButton,
  PinterestShareButton,
  EmailShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
  LinkedinIcon,
  TelegramIcon,
  RedditIcon,
  PinterestIcon,
  EmailIcon,
} from "react-share";

const SocialShare = () => {
  const url = "https://buildupbootcamp.com/"; // apna link
  const title = "Check out this amazing content! ";// content apna 
  const image = "https://yourwebsite.com/thumbnail.png"; // Pinterest ke liye zaroori

  return (
    <div className="flex justify-center items-center bg-gray-100 p-20">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-2xl">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Share with Friends
        </h2>

        {/* Social media grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <FacebookShareButton url={url} quote={title}>
            <div className="flex flex-col items-center group">
              <FacebookIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-blue-600 transition">
                Facebook
              </span>
            </div>
          </FacebookShareButton>

          <TwitterShareButton url={url} title={title}>
            <div className="flex flex-col items-center group">
              <TwitterIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-sky-500 transition">
                Twitter
              </span>
            </div>
          </TwitterShareButton>

          <WhatsappShareButton url={url} title={title}>
            <div className="flex flex-col items-center group">
              <WhatsappIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-green-600 transition">
                WhatsApp
              </span>
            </div>
          </WhatsappShareButton>

          <LinkedinShareButton url={url} title={title}>
            <div className="flex flex-col items-center group">
              <LinkedinIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-blue-700 transition">
                LinkedIn
              </span>
            </div>
          </LinkedinShareButton>

          <TelegramShareButton url={url} title={title}>
            <div className="flex flex-col items-center group">
              <TelegramIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-sky-600 transition">
                Telegram
              </span>
            </div>
          </TelegramShareButton>

          <RedditShareButton url={url} title={title}>
            <div className="flex flex-col items-center group">
              <RedditIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-orange-600 transition">
                Reddit
              </span>
            </div>
          </RedditShareButton>

          <PinterestShareButton url={url} media={image}>
            <div className="flex flex-col items-center group">
              <PinterestIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-red-600 transition">
                Pinterest
              </span>
            </div>
          </PinterestShareButton>

          <EmailShareButton url={url} subject="Hey! Check this out" body={title}>
            <div className="flex flex-col items-center group">
              <EmailIcon size={70} round />
              <span className="mt-2 text-sm font-medium text-gray-700 group-hover:text-gray-900 transition">
                Email
              </span>
            </div>
          </EmailShareButton>
        </div>
      </div>
    </div>
  );
};

export default SocialShare;
