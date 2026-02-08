export default function Home() {
  const events = [
    { id: 1, title: "Music Concert" },
    { id: 2, title: "Tech Conference" },
    { id: 3, title: "College Fest" },
    { id: 4, title: "Workshop on React" },
  ];

  return (
    <div>
      <h1>Event Booking System</h1>

      <h2>Events</h2>
      {events.map(event => (
        <p key={event.id}>{event.title}</p>
      ))}
    </div>
  );
}
