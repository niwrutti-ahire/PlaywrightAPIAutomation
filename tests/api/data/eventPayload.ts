export type EventPayload = {
    title: string;
    description: string;
    category: string;
    venue: string;
    city: string;
    eventDate: string;
    price: number;
    totalSeats: number;
    imageUrl: string;
};

export function createEventPayload(): EventPayload {
    return {
        title: `API regression event ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        description: 'Event created by the API regression test.',
        category: 'Conference',
        venue: 'Automation Test Venue',
        city: 'Bangalore',
        eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        price: 2500,
        totalSeats: 10,
        imageUrl: 'https://example.com/banner.jpg'
    };
}
