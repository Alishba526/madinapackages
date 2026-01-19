import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, Quote, MapPin, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";

const galleryImages = [
  {
    src: gallery1,
    title: "Night Tawaf",
    location: "Masjid al-Haram, Makkah",
    description: "Pilgrims performing Tawaf around the Kaaba under the moonlight",
  },
  {
    src: gallery2,
    title: "Prophet's Mosque",
    location: "Madinah",
    description: "The beautiful green dome of Al-Masjid an-Nabawi at sunset",
  },
  {
    src: gallery3,
    title: "Moments of Joy",
    location: "Makkah",
    description: "Happy pilgrims after completing their Umrah rituals",
  },
  {
    src: gallery4,
    title: "Makkah Skyline",
    location: "Makkah",
    description: "Aerial view of the Clock Tower and Haram at dusk",
  },
  {
    src: gallery5,
    title: "Sacred Architecture",
    location: "Makkah",
    description: "The magnificent interior of the Masjid al-Haram expansion",
  },
  {
    src: gallery6,
    title: "Day of Arafat",
    location: "Mount Arafat",
    description: "Millions of pilgrims gathered on the plain of Arafat during Hajj",
  },
];

const testimonialStories = [
  {
    name: "Ibrahim & Aisha Khan",
    location: "Birmingham, UK",
    year: "2024",
    rating: 5,
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face",
    before: "We had been planning our Umrah for years but kept postponing due to work and family commitments. We were anxious about managing the trip with our elderly parents.",
    after: "Alhamdulillah, Al-Hijra made everything seamless. The wheelchair assistance for my parents, the proximity of the hotel to Haram, and the patient guides who helped us with every ritual - it was beyond our expectations. Our parents cried tears of joy at the Kaaba.",
    journey: "Premium Umrah - 14 Days",
  },
  {
    name: "Dr. Yusuf Ahmed",
    location: "Chicago, USA",
    year: "2024",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
    before: "As a busy surgeon, I barely had time to plan anything. I was skeptical about travel agencies and worried about being in a large group with no personal space.",
    after: "The Luxury package was worth every penny. Private transportation, a suite overlooking the Haram, and a personal guide who adjusted the schedule around my prayer times. I could focus entirely on my ibadah. This trip healed my soul.",
    journey: "Luxury Umrah - 21 Days",
  },
  {
    name: "Zainab & Family",
    location: "Sydney, Australia",
    year: "2023",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
    before: "Traveling from Australia with 3 young children seemed impossible. We were worried about the long journey, jet lag, and managing kids in crowded places.",
    after: "Al-Hijra arranged family-friendly accommodations, provided a stroller, and even organized special kids' activities during downtime. The guides were so patient with our children. My 6-year-old still talks about seeing the Kaaba for the first time!",
    journey: "Family Umrah Package - 12 Days",
  },
  {
    name: "Hassan Mohammed",
    location: "Lagos, Nigeria",
    year: "2024",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    before: "This was my first international trip ever. I was nervous about the visa process, navigating airports, and performing Umrah correctly. I didn't know what to expect.",
    after: "From the moment I submitted my documents, Al-Hijra handled everything. They arranged airport assistance, taught us the rituals beforehand, and their scholar guide corrected my prayers gently. I returned home a changed man with memories I'll cherish forever.",
    journey: "Economy Umrah - 10 Days",
  },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-emerald overflow-hidden">
          <div className="absolute inset-0 pattern-islamic opacity-20" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold font-medium text-sm uppercase tracking-wider">
                Our Gallery
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-primary-foreground mt-3 mb-6">
                Blessed <span className="text-gold">Memories</span>
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
                Explore beautiful moments captured during our pilgrims' sacred journeys
                to Makkah and Madinah.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Photo Gallery Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Journey <span className="text-primary">Highlights</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Click on any image to view it in full size
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedImage(index)}
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-soft hover:shadow-card transition-all duration-300">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h3 className="font-serif text-xl font-bold text-primary-foreground mb-1">
                        {image.title}
                      </h3>
                      <p className="text-primary-foreground/70 text-sm flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {image.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-6 right-6 text-primary-foreground hover:text-gold transition-colors"
                onClick={() => setSelectedImage(null)}
              >
                <X className="w-8 h-8" />
              </button>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="max-w-5xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={galleryImages[selectedImage].src}
                  alt={galleryImages[selectedImage].title}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="mt-4 text-center">
                  <h3 className="font-serif text-2xl font-bold text-primary-foreground">
                    {galleryImages[selectedImage].title}
                  </h3>
                  <p className="text-primary-foreground/70">
                    {galleryImages[selectedImage].description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pilgrim Stories - Before & After */}
        <section className="py-20 bg-secondary/50 pattern-islamic">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <span className="text-gold font-medium text-sm uppercase tracking-wider">
                Pilgrim Stories
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
                Life-Changing <span className="text-primary">Journeys</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Read the heartfelt stories of our pilgrims - their hopes before the journey
                and their transformations after experiencing the blessed lands.
              </p>
            </motion.div>

            <div className="space-y-12 max-w-5xl mx-auto">
              {testimonialStories.map((story, index) => (
                <motion.div
                  key={story.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-card rounded-3xl shadow-card overflow-hidden"
                >
                  {/* Header */}
                  <div className="bg-gradient-emerald p-6 flex items-center gap-4">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-16 h-16 rounded-full object-cover border-3 border-gold"
                    />
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-bold text-primary-foreground">
                        {story.name}
                      </h3>
                      <div className="flex items-center gap-4 text-primary-foreground/70 text-sm">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {story.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {story.year}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(story.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Before */}
                      <div className="relative">
                        <div className="absolute -top-2 -left-2 w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-muted-foreground">1</span>
                        </div>
                        <div className="bg-muted/50 rounded-2xl p-6 h-full">
                          <h4 className="font-serif text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                            <span className="text-muted-foreground">Before:</span> The Journey Begins
                          </h4>
                          <p className="text-foreground/80 leading-relaxed italic">
                            "{story.before}"
                          </p>
                        </div>
                      </div>

                      {/* After */}
                      <div className="relative">
                        <div className="absolute -top-2 -left-2 w-8 h-8 bg-gold rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-foreground">2</span>
                        </div>
                        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 h-full">
                          <h4 className="font-serif text-lg font-bold text-foreground mb-3 flex items-center gap-2">
                            <span className="text-primary">After:</span> A Soul Transformed
                          </h4>
                          <p className="text-foreground/80 leading-relaxed">
                            "{story.after}"
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Package Badge */}
                    <div className="mt-6 pt-6 border-t border-border flex items-center justify-between">
                      <span className="bg-gold/10 text-gold px-4 py-2 rounded-full text-sm font-medium">
                        {story.journey}
                      </span>
                      <Quote className="w-8 h-8 text-muted" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                Ready to Create Your Own <span className="text-primary">Blessed Memories</span>?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                Join thousands of pilgrims who have embarked on this life-changing journey with us.
              </p>
              <a
                href="/#packages"
                className="inline-flex items-center justify-center bg-gradient-gold text-foreground font-semibold shadow-gold hover:shadow-lg hover:scale-[1.02] transition-all duration-300 h-14 rounded-xl px-10 text-lg"
              >
                Explore Packages
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;
