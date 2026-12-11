/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Navbar, PageView} from './components/Navbar';
import {HeroWithQuickBooking} from './components/HeroWithQuickBooking';
import {MenuSection} from './components/MenuSection';
import {SignatureDishes} from './components/SignatureDishes';
import {EventsAndGallery} from './components/EventsAndGallery';
import {ChefsAndReviews} from './components/ChefsAndReviews';
import {ContactPage} from './components/ContactPage';
import {Footer} from './components/Footer';

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  const defaultDate = getTodayIsoDate();
  const [activePage, setActivePage] = useState<PageView>('home');
  const [bookingNote, setBookingNote] = useState('');

  const handleNavigateHomeSection = (sectionId?: string) => {
    setActivePage('home');
    requestAnimationFrame(() => {
      if (!sectionId) {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  };

  const handleNavigateContact = () => {
    setActivePage('contact');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectDishForBooking = (dishName: string) => {
    setBookingNote(`Dish request: ${dishName}`);
    handleNavigateContact();
  };

  const handleSelectEventBooking = (eventTitle: string) => {
    setBookingNote(`Event inquiry: ${eventTitle}`);
    handleNavigateContact();
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#171513]">
      <Navbar
        activePage={activePage}
        onNavigateHomeSection={handleNavigateHomeSection}
        onNavigateContact={handleNavigateContact}
      />

      <main>
        {activePage === 'home' ? (
          <>
            <HeroWithQuickBooking
              onNavigateSection={handleNavigateHomeSection}
              onNavigateContact={handleNavigateContact}
            />

            <MenuSection onSelectDishForBooking={handleSelectDishForBooking} />

            <SignatureDishes onReserveDish={handleSelectDishForBooking} />

            <EventsAndGallery onSelectEventBooking={handleSelectEventBooking} />

            <ChefsAndReviews />
          </>
        ) : (
          <ContactPage
            defaultDate={defaultDate}
            prefillNote={bookingNote}
            onBackHome={() => handleNavigateHomeSection()}
          />
        )}
      </main>

      <Footer
        onNavigateHomeSection={handleNavigateHomeSection}
        onNavigateContact={handleNavigateContact}
      />
    </div>
  );
}
