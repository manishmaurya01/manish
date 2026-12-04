import { useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
} from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import { Card, CardHeader } from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { calendarEvents } from "../../data/appData";
import { cx } from "../../utils/cx";
import { showToast } from "../../utils/toast";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const tones = ["primary", "violet", "aqua", "amber", "coral"];

export default function Calendar() {
  const [cursor, setCursor] = useState(new Date(2026, 11, 1));
  const [events, setEvents] = useState(calendarEvents);
  const [modalOpen, setModalOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: "", day: 1, time: "10:00" });

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const today = new Date(2026, 11, 4);

  const cells = useMemo(() => {
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrev = new Date(year, month, 0).getDate();
    const result = [];
    for (let index = 0; index < offset; index += 1) {
      result.push({ day: daysInPrev - offset + index + 1, muted: true });
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      result.push({ day, muted: false });
    }
    let next = 1;
    while (result.length % 7 !== 0 || result.length < 35) {
      result.push({ day: next, muted: true, next: true });
      next += 1;
    }
    return result;
  }, [year, month]);

  const monthEvents = useMemo(() => {
    if (year !== 2026 || month !== 11) return [];
    return events;
  }, [events, year, month]);

  function shift(delta) {
    setCursor(new Date(year, month + delta, 1));
  }

  function eventsFor(day) {
    return monthEvents.filter((event) => event.day === day);
  }

  function addEvent(event) {
    event.preventDefault();
    if (!newEvent.title.trim()) {
      showToast.warning("Add a title", { description: "Give the event a short name first." });
      return;
    }
    setEvents((current) => [
      ...current,
      {
        id: Date.now(),
        title: newEvent.title.trim(),
        day: Number(newEvent.day),
        time: newEvent.time,
        tone: tones[current.length % tones.length],
      },
    ]);
    setCursor(new Date(2026, 11, 1));
    setModalOpen(false);
    setNewEvent({ title: "", day: 1, time: "10:00" });
    showToast.success("Event created", { description: `${newEvent.title} was added to the calendar.` });
  }

  return (
    <div>
      <PageHeader
        eyebrow="Applications"
        title="Calendar"
        subtitle="Plan the month, spot collisions and keep every team aligned."
        actions={
          <Button size="sm" icon={Plus} onClick={() => setModalOpen(true)}>
            New event
          </Button>
        }
      />

      <div className="calendar-layout">
        <Card>
          <div className="calendar-head">
            <div>
              <h2>{monthNames[month]} {year}</h2>
              <span className="text-xs muted">{monthEvents.length} scheduled events</span>
            </div>
            <div className="row gap-6">
              <button type="button" className="btn-icon sm" onClick={() => shift(-1)} aria-label="Previous month">
                <ChevronLeft size={16} />
              </button>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setCursor(new Date(2026, 11, 1))}>
                Today
              </button>
              <button type="button" className="btn-icon sm" onClick={() => shift(1)} aria-label="Next month">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="calendar-weekdays">
            {weekdays.map((day) => <span key={day}>{day}</span>)}
          </div>

          <div className="calendar-grid">
            {cells.map((cell, index) => {
              const isToday =
                !cell.muted &&
                cell.day === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear();
              return (
                <div
                  key={`${cell.day}-${index}`}
                  className={cx("calendar-cell", cell.muted && "muted", isToday && "today")}
                >
                  <span className="calendar-date">{cell.day}</span>
                  <div className="calendar-events">
                    {!cell.muted && eventsFor(cell.day).slice(0, 2).map((event) => (
                      <button
                        type="button"
                        key={event.id}
                        className={`calendar-event ${event.tone}`}
                        title={`${event.time} · ${event.title}`}
                        onClick={() => showToast.info(event.title, { description: `${monthNames[month]} ${event.day} at ${event.time}` })}
                      >
                        {event.time} {event.title}
                      </button>
                    ))}
                    {!cell.muted && eventsFor(cell.day).length > 2 ? (
                      <span className="calendar-more">+{eventsFor(cell.day).length - 2} more</span>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="stack">
          <Card>
            <CardHeader title="Upcoming" subtitle="Next events on the calendar" />
            <div className="card-body">
              <div className="stack">
                {monthEvents.slice(0, 5).map((event) => (
                  <div className="upcoming-event" key={event.id}>
                    <span className={`upcoming-date ${event.tone}`}>
                      <CalendarDays size={15} />
                      {event.day}
                    </span>
                    <div className="list-main">
                      <strong>{event.title}</strong>
                      <small><Clock size={11} /> {event.time}</small>
                    </div>
                  </div>
                ))}
                {monthEvents.length === 0 ? (
                  <p className="muted text-sm">No events in this month. Add one to get started.</p>
                ) : null}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Calendars" subtitle="Visible layers" />
            <div className="card-body">
              <div className="stack">
                {[
                  ["Team events", "primary", true],
                  ["Product launches", "violet", true],
                  ["Finance deadlines", "amber", true],
                  ["Personal", "aqua", false],
                ].map(([label, tone, checked]) => (
                  <label className="check" key={label}>
                    <input type="checkbox" defaultChecked={checked} /> 
                    <span className={`legend-dot ${tone}`} style={{ background: `var(--${tone === "primary" ? "primary" : tone === "violet" ? "violet" : tone === "amber" ? "amber" : "aqua"})` }} />
                    {label}
                  </label>
                ))}
              </div>
              <Badge tone="primary" className="mt-16">Demo calendar</Badge>
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create event"
        description="Add a demo event to the December 2026 calendar."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" form="event-form" className="btn">Create event</button>
          </>
        }
      >
        <form id="event-form" className="stack" onSubmit={addEvent}>
          <div className="field">
            <label htmlFor="event-title">Event title</label>
            <input
              id="event-title"
              className="input"
              placeholder="e.g. Sprint planning"
              value={newEvent.title}
              onChange={(event) => setNewEvent((current) => ({ ...current, title: event.target.value }))}
            />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="event-day">Day</label>
              <input
                id="event-day"
                type="number"
                min="1"
                max="31"
                className="input"
                value={newEvent.day}
                onChange={(event) => setNewEvent((current) => ({ ...current, day: event.target.value }))}
              />
            </div>
            <div className="field">
              <label htmlFor="event-time">Time</label>
              <input
                id="event-time"
                type="time"
                className="input"
                value={newEvent.time}
                onChange={(event) => setNewEvent((current) => ({ ...current, time: event.target.value }))}
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
