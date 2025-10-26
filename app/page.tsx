import EventCard from "@/components/EventCard"
import ExploreBtn from "@/components/ExploreBtn"


const events = [
  {image : '/images/event1.png', title: 'Event 1', slug: 'event-1', location: 'New York', date: '2024-07-15', time: '10:00 AM'},
  {image : '/images/event2.png', title: 'Event 2', slug: 'event-2', location: 'San Francisco', date: '2024-08-20', time: '2:00 PM'},
]
function Page() {
  return (
      <section>
            <h1 className="text-center">The Hub for Every Dev <br /> Event You Can not Miss</h1>
            <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in One Place</p>

            <ExploreBtn />


            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>

                <ul className="events">
                    {events.map((event) => (
                        <li key={event.title} className="list-none">
                            <EventCard {...event} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
  )
}
export default Page