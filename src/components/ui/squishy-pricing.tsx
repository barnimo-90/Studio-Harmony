"use client";

import { motion } from 'framer-motion';

export const SquishyPricing = ({
  cards = []
}: {
  cards?: {
    label: string;
    monthlyPrice: string;
    description: string;
    cta: string;
    background: string;
    bgType: 1 | 2 | 3;
  }[];
}) => {
  return (
    <section className="bg-background px-4 py-32 transition-colors relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 mb-20">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold font-space uppercase tracking-tighter mb-6"
          >
            Transparent Pricing
          </motion.h2>
          <p className="text-gray-400 font-light max-w-xl mx-auto">
            Choose the perfect package for your creative needs. Premium quality without the premium price tag.
          </p>
        </div>
      </div>

      <div className="mx-auto flex w-fit flex-wrap justify-center gap-4">
        {cards.length > 0 ? (
          cards.map((card) => (
            <PricingCard
              key={card.label}
              label={card.label}
              monthlyPrice={card.monthlyPrice}
              description={card.description}
              cta={card.cta}
              background={card.background}
              BGComponent={
                card.bgType === 1
                  ? BGComponent1
                  : card.bgType === 2
                  ? BGComponent2
                  : BGComponent3
              }
            />
          ))
        ) : (
          <>
            <PricingCard
              label="Individual"
              monthlyPrice="299"
              description="For individuals who want to understand why their landing pages aren't working"
              cta="Sign up"
              background="bg-indigo-500 dark:bg-indigo-600"
              BGComponent={BGComponent1}
            />
            <PricingCard
              label="Company"
              monthlyPrice="999"
              description="For mid-sized companies who are serious about boosting their revenue by 30%"
              cta="Sign up"
              background="bg-purple-500 dark:bg-purple-600"
              BGComponent={BGComponent2}
            />
            <PricingCard
              label="Enterprise"
              monthlyPrice="4,999"
              description="For large enterprises looking to outsource their conversion rate optimization"
              cta="Book a call"
              background="bg-pink-500 dark:bg-pink-600"
              BGComponent={BGComponent3}
            />
          </>
        )}
      </div>
    </section>
  );
};

const PricingCard = ({
  label,
  monthlyPrice,
  description,
  cta,
  background,
  BGComponent,
}: any) => {
  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      animate="initial"
      transition={{ duration: 1, ease: "backInOut" }}
      variants={{ initial: { scale: 1, zIndex: 1 }, hover: { scale: 1.05, zIndex: 50 } }}
      className={`relative h-96 w-80 shrink-0 overflow-hidden rounded-xl p-8 ${background} shadow-lg hover:shadow-xl transition-all`}
    >
      <div className="relative z-10 text-white">
        <span className="mb-3 block w-fit rounded-full bg-white/20 backdrop-blur-sm px-3 py-0.5 text-sm font-medium text-white border border-white/20">
          {label}
        </span>
        <motion.span
          variants={{ initial: { scale: 0.85 }, hover: { scale: 1 } }}
          transition={{ duration: 1, ease: "backInOut" }}
          className="my-2 block origin-top-left font-mono text-6xl font-black leading-[1.2]"
        >
          {monthlyPrice}
        </motion.span>
        <p className="text-lg text-white/90">{description}</p>
      </div>
      <button 
        onClick={() => {
          const el = document.querySelector('#contact');
          // @ts-ignore
          if (el && window.lenis) window.lenis.scrollTo(el);
          else if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-4 left-4 right-4 z-20 rounded-lg border-2 border-white bg-white py-2 text-center font-mono font-black uppercase text-neutral-800 backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:text-white hover:border-white/80 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent"
      >
        {cta}
      </button>
      <BGComponent />
    </motion.div>
  );
};

const BGComponent1 = () => (
  <motion.svg
    width="320"
    height="384"
    viewBox="0 0 320 384"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    variants={{ initial: { scale: 1 }, hover: { scale: 1.5 } }}
    transition={{ duration: 1, ease: "backInOut" }}
    className="absolute inset-0 z-0"
  >
    <motion.circle
      variants={{ initial: { scaleY: 1, y: 0 }, hover: { scaleY: 0.5, y: -25 } }}
      transition={{ duration: 1, ease: "backInOut", delay: 0.2 }}
      cx="160.5"
      cy="114.5"
      r="101.5"
      fill="rgba(0, 0, 0, 0.2)"
      className="dark:fill-white/10"
    />
    <motion.ellipse
      variants={{ initial: { scaleY: 1, y: 0 }, hover: { scaleY: 2.25, y: -25 } }}
      transition={{ duration: 1, ease: "backInOut", delay: 0.2 }}
      cx="160.5"
      cy="265.5"
      rx="101.5"
      ry="43.5"
      fill="rgba(0, 0, 0, 0.2)"
      className="dark:fill-white/10"
    />
  </motion.svg>
);

const BGComponent2 = () => (
  <motion.svg
    width="320"
    height="384"
    viewBox="0 0 320 384"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    variants={{ initial: { scale: 1 }, hover: { scale: 1.05 } }}
    transition={{ duration: 1, ease: "backInOut" }}
    className="absolute inset-0 z-0"
  >
    <motion.rect
      x="14"
      width="153"
      height="153"
      rx="15"
      fill="rgba(0, 0, 0, 0.2)"
      className="dark:fill-white/10"
      variants={{ initial: { y: 12, rotate: 0, scaleX: 1 }, hover: { y: 219, rotate: 90, scaleX: 2 } }}
      transition={{ delay: 0.2, duration: 1, ease: "backInOut" }}
    />
    <motion.rect
      x="155"
      width="153"
      height="153"
      rx="15"
      fill="rgba(0, 0, 0, 0.2)"
      className="dark:fill-white/10"
      variants={{ initial: { y: 219, rotate: 0, scaleX: 1 }, hover: { y: 12, rotate: 90, scaleX: 2 } }}
      transition={{ delay: 0.2, duration: 1, ease: "backInOut" }}
    />
  </motion.svg>
);

const BGComponent3 = () => (
  <motion.svg
    width="320"
    height="384"
    viewBox="0 0 320 384"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    variants={{ initial: { scale: 1 }, hover: { scale: 1.25 } }}
    transition={{ duration: 1, ease: "backInOut" }}
    className="absolute inset-0 z-0"
  >
    <motion.path
      variants={{ initial: { y: 0 }, hover: { y: -50 } }}
      transition={{ delay: 0.3, duration: 1, ease: "backInOut" }}
      d="M148.893 157.531C154.751 151.673 164.249 151.673 170.107 157.531L267.393 254.818C273.251 260.676 273.251 270.173 267.393 276.031L218.75 324.674C186.027 357.397 132.973 357.397 100.25 324.674L51.6068 276.031C45.7489 270.173 45.7489 260.676 51.6068 254.818L148.893 157.531Z"
      fill="rgba(0, 0, 0, 0.2)"
      className="dark:fill-white/10"
    />
    <motion.path
      variants={{ initial: { y: 0 }, hover: { y: -50 } }}
      transition={{ delay: 0.2, duration: 1, ease: "backInOut" }}
      d="M148.893 99.069C154.751 93.2111 164.249 93.2111 170.107 99.069L267.393 196.356C273.251 202.213 273.251 211.711 267.393 217.569L218.75 266.212C186.027 298.935 132.973 298.935 100.25 266.212L51.6068 217.569C45.7489 211.711 45.7489 202.213 51.6068 196.356L148.893 99.069Z"
      fill="rgba(0, 0, 0, 0.2)"
      className="dark:fill-white/10"
    />
    <motion.path
      variants={{ initial: { y: 0 }, hover: { y: -50 } }}
      transition={{ delay: 0.1, duration: 1, ease: "backInOut" }}
      d="M148.893 40.6066C154.751 34.7487 164.249 34.7487 170.107 40.6066L267.393 137.893C273.251 143.751 273.251 153.249 267.393 159.106L218.75 207.75C186.027 240.473 132.973 240.473 100.25 207.75L51.6068 159.106C45.7489 153.249 45.7489 143.751 51.6068 137.893L148.893 40.6066Z"
      fill="rgba(0, 0, 0, 0.2)"
      className="dark:fill-white/10"
    />
  </motion.svg>
);
