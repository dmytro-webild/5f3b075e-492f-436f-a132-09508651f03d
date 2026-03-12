"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterMedia from '@/components/sections/footer/FooterMedia';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-bubble"
      defaultTextAnimation="background-highlight"
      borderRadius="soft"
      contentWidth="medium"
      sizing="large"
      background="floatingGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "About", id: "about" },
            { name: "Experiences", id: "experiences" },
            { name: "Directory", id: "directory" },
            { name: "Visit", id: "visit" },
            { name: "Leasing", id: "leasing" }
          ]}
          button={{ text: "Get Directions", href: "visit" }}
          brandName="Hope Plaza"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardTestimonial
          title="Welcome to Hope Plaza"
          description="A vibrant destination for dining, shopping, and everyday essentials. Where community meets convenience."
          tag="Discover Hope"
          imageSrc="http://img.b2bpic.net/free-photo/lateral-view-waiter-who-is-serving-dinner-two-pretty-friends-women-elegant-restaurant-with-perfect-view-from-window_8353-10574.jpg"
          imageAlt="Hope Plaza outdoor dining and shopping area"
          mediaAnimation="slide-up"
          useInvertedBackground={false}
          background={{ variant: "plain" }}
          testimonials={[
            {
              name: "Sarah Johnson",              handle: "Visitor",              testimonial: "A bit of everything here and pleasant atmosphere with shops and eateries!",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-standing-office_23-2147899580.jpg?_wi=1",              imageAlt: "Sarah Johnson"
            },
            {
              name: "Michael Chen",              handle: "Regular Guest",              testimonial: "Awesome food, great atmosphere and professional and attentive staff.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=1",              imageAlt: "Michael Chen"
            },
            {
              name: "Emily Rodriguez",              handle: "Traveler",              testimonial: "Great stop during our travels. So many options and plenty of space.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-business-woman-standing-with-crossed-arms_23-2148095676.jpg?_wi=1",              imageAlt: "Emily Rodriguez"
            },
            {
              name: "David Kim",              handle: "Local",              testimonial: "Busy and lively with amazing food.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-man_23-2148514859.jpg?_wi=1",              imageAlt: "David Kim"
            }
          ]}
          buttons={[
            { text: "Explore Businesses", href: "directory" },
            { text: "Visit Us", href: "visit" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="A Community Hub in the Heart of the Area"
          description={[
            "Hope Plaza is more than a shopping center — it's a place where locals gather, travelers stop, and great experiences happen daily.",            "From beloved local restaurants to convenient services and specialty shops, Hope Plaza offers a little bit of everything in a welcoming, lively atmosphere.",            "Visitors love the energy, the variety, and the feeling that there's always something worth stopping for."
          ]}
          useInvertedBackground={false}
          showBorder={true}
          buttons={[{ text: "Learn More", href: "#" }]}
        />
      </div>

      <div id="experiences" data-section="experiences">
        <FeatureCardMedia
          title="Featured Experiences"
          description="Discover what makes Hope Plaza special. From culinary delights to essential services."
          features={[
            {
              id: "1",              title: "Dining",              description: "Discover local favorites and must-try restaurants. From comfort food to quick bites, there's something for every appetite.",              tag: "Culinary",              imageSrc: "http://img.b2bpic.net/free-photo/assortment-kitchenware-white-tableview-white-round-table-with-stacks-white-plates-empt_132075-14139.jpg?_wi=1",              imageAlt: "Restaurant dining experience"
            },
            {
              id: "2",              title: "Shops & Services",              description: "Barbershops, specialty stores, and everyday essentials all in one convenient location.",              tag: "Services",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-wearing-face-mask-store_23-2149148472.jpg?_wi=1",              imageAlt: "Retail shops and services"
            },
            {
              id: "3",              title: "Coffee & Relaxation",              description: "Grab coffee, take a walk around the plaza, and enjoy a relaxed atmosphere loved by locals.",              tag: "Leisure",              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-enjoying-time-restaurant_23-2147891122.jpg?_wi=1",              imageAlt: "Coffee shop and plaza courtyard"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-standing-office_23-2147899580.jpg?_wi=2",              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",              name: "Michael Chen",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=2",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              name: "Emily Rodriguez",              imageSrc: "http://img.b2bpic.net/free-photo/happy-business-woman-standing-with-crossed-arms_23-2148095676.jpg?_wi=2",              imageAlt: "Emily Rodriguez"
            },
            {
              id: "4",              name: "David Kim",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-man_23-2148514859.jpg?_wi=2",              imageAlt: "David Kim"
            },
            {
              id: "5",              name: "Jessica Martinez",              imageSrc: "http://img.b2bpic.net/free-photo/real-professional-smiling-businesswoman-looking-confident-determined-face-expression-standing-suit-white-background_1258-123234.jpg",              imageAlt: "Jessica Martinez"
            },
            {
              id: "6",              name: "James Wilson",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-businessman_23-2147899818.jpg",              imageAlt: "James Wilson"
            }
          ]}
          cardTitle="Why Visitors Love Hope Plaza"
          cardTag="Community Favorites"
          cardAnimation="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="directory" data-section="directory">
        <ProductCardThree
          title="Explore Our Businesses"
          description="Discover the diverse dining, shopping, and service options at Hope Plaza."
          products={[
            {
              id: "1",              name: "Restaurants",              price: "Visit",              imageSrc: "http://img.b2bpic.net/free-photo/assortment-kitchenware-white-tableview-white-round-table-with-stacks-white-plates-empt_132075-14139.jpg?_wi=2",              imageAlt: "Restaurant options"
            },
            {
              id: "2",              name: "Cafes & Coffee",              price: "Explore",              imageSrc: "http://img.b2bpic.net/free-photo/young-couple-enjoying-time-restaurant_23-2147891122.jpg?_wi=2",              imageAlt: "Coffee shops"
            },
            {
              id: "3",              name: "Barbershop & Services",              price: "Browse",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-wearing-face-mask-store_23-2149148472.jpg?_wi=2",              imageAlt: "Services available"
            },
            {
              id: "4",              name: "Specialty Stores",              price: "Shop",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-wearing-face-mask-store_23-2149148472.jpg?_wi=3",              imageAlt: "Specialty retail"
            },
            {
              id: "5",              name: "Local Favorites",              price: "Discover",              imageSrc: "http://img.b2bpic.net/free-photo/assortment-kitchenware-white-tableview-white-round-table-with-stacks-white-plates-empt_132075-14139.jpg?_wi=3",              imageAlt: "Local businesses"
            },
            {
              id: "6",              name: "Pizza & Bites",              price: "Order",              imageSrc: "http://img.b2bpic.net/free-photo/assortment-kitchenware-white-tableview-white-round-table-with-stacks-white-plates-empt_132075-14139.jpg?_wi=4",              imageAlt: "Quick dining"
            }
          ]}
          textboxLayout="default"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          useInvertedBackground={false}
        />
      </div>

      <div id="visit" data-section="visit">
        <FeatureCardMedia
          title="Easy to Reach. Easy to Enjoy."
          description="Conveniently located with quick access from Route 1, Hope Plaza is a perfect stop whether you're running errands, meeting friends for lunch, or exploring local favorites."
          features={[
            {
              id: "1",              title: "Ample Parking",              description: "Convenient parking right at your doorstep with plenty of accessible spaces for all visitors.",              tag: "Parking",              imageSrc: "http://img.b2bpic.net/free-vector/taxi-app-interface_23-2148483658.jpg?_wi=1",              imageAlt: "Parking information"
            },
            {
              id: "2",              title: "Quick Highway Access",              description: "Just minutes off Route 1 for easy access from anywhere in the region.",              tag: "Location",              imageSrc: "http://img.b2bpic.net/free-vector/taxi-app-interface_23-2148483658.jpg?_wi=2",              imageAlt: "Location map"
            },
            {
              id: "3",              title: "Walkable Layout",              description: "Beautiful plaza design encourages leisurely strolls between shops, restaurants, and services.",              tag: "Design",              imageSrc: "http://img.b2bpic.net/free-vector/taxi-app-interface_23-2148483658.jpg?_wi=3",              imageAlt: "Plaza layout"
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Get Directions", href: "#" }]}
        />
      </div>

      <div id="leasing" data-section="leasing">
        <ContactCTA
          tag="Join Our Community"
          title="Bring Your Business to Hope Plaza"
          description="Join a vibrant retail destination filled with loyal customers and daily foot traffic. Hope Plaza is home to beloved restaurants, service businesses, and specialty shops that keep visitors coming back."
          background={{ variant: "plain" }}
          buttons={[
            { text: "Inquire About Leasing", href: "#" },
            { text: "Leasing Information", href: "#" }
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/cinematic-style-mall_23-2151551192.jpg"
          imageAlt="Hope Plaza evening view"
          logoText="Hope Plaza"
          copyrightText="© 2025 Hope Plaza. All rights reserved."
          columns={[
            {
              title: "Explore",              items: [
                { label: "Dining", href: "experiences" },
                { label: "Shops & Services", href: "experiences" },
                { label: "Directory", href: "directory" }
              ]
            },
            {
              title: "Visit",              items: [
                { label: "Location & Hours", href: "visit" },
                { label: "Directions", href: "visit" },
                { label: "Parking Info", href: "visit" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "About Us", href: "about" },
                { label: "Leasing", href: "leasing" },
                { label: "Contact", href: "leasing" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}