import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import PositioningPath from "@/components/PositioningPath";
import Gallery from "@/components/Gallery";
import LocationAmenities from "@/components/LocationAmenities";
import RemoteWork from "@/components/RemoteWork";
import AvailabilityForm from "@/components/AvailabilityForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <PositioningPath />
        <Gallery />
        <LocationAmenities />
        <RemoteWork />
        <AvailabilityForm />
      </main>
      <Footer />
    </>
  );
}
