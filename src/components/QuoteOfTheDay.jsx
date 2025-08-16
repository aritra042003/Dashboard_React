import React, { useState, useEffect } from "react";

// 50 quotes
const quotes = [
  { q: "The best way to get started is to quit talking and begin doing.", a: "Walt Disney" },
  { q: "Don’t let yesterday take up too much of today.", a: "Will Rogers" },
  { q: "It’s not whether you get knocked down, it’s whether you get up.", a: "Vince Lombardi" },
  { q: "If you are working on something exciting, it will keep you motivated.", a: "Steve Jobs" },
  { q: "Success is not in what you have, but who you are.", a: "Bo Bennett" },
  { q: "Hardships often prepare ordinary people for an extraordinary destiny.", a: "C.S. Lewis" },
  { q: "Believe you can and you’re halfway there.", a: "Theodore Roosevelt" },
  { q: "Act as if what you do makes a difference. It does.", a: "William James" },
  { q: "Happiness is not something ready-made. It comes from your own actions.", a: "Dalai Lama" },
  { q: "Success is going from failure to failure without losing your enthusiasm.", a: "Winston Churchill" },
  { q: "Do what you can with all you have, wherever you are.", a: "Theodore Roosevelt" },
  { q: "Don’t watch the clock; do what it does. Keep going.", a: "Sam Levenson" },
  { q: "Great things never come from comfort zones.", a: "Anonymous" },
  { q: "Dream bigger. Do bigger.", a: "Anonymous" },
  { q: "Opportunities don’t happen, you create them.", a: "Chris Grosser" },
  { q: "Success doesn’t just find you. You have to go out and get it.", a: "Anonymous" },
  { q: "The harder you work for something, the greater you’ll feel when you achieve it.", a: "Anonymous" },
  { q: "Don’t stop when you’re tired. Stop when you’re done.", a: "Marilyn Monroe" },
  { q: "Wake up with determination. Go to bed with satisfaction.", a: "George Lorimer" },
  { q: "Do something today that your future self will thank you for.", a: "Sean Patrick Flanery" },
  { q: "Little things make big days.", a: "Anonymous" },
  { q: "It’s going to be hard, but hard does not mean impossible.", a: "Anonymous" },
  { q: "Push yourself, because no one else is going to do it for you.", a: "Anonymous" },
  { q: "Don’t wait for opportunity. Create it.", a: "George Bernard Shaw" },
  { q: "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.", a: "Anonymous" },
  { q: "The key to success is to focus on goals, not obstacles.", a: "Anonymous" },
  { q: "Dream it. Wish it. Do it.", a: "Anonymous" },
  { q: "Good things come to people who wait, but better things come to those who go out and get them.", a: "Abraham Lincoln" },
  { q: "If you want to achieve greatness stop asking for permission.", a: "Anonymous" },
  { q: "To live a creative life, we must lose our fear of being wrong.", a: "Joseph Chilton Pearce" },
  { q: "If you are not willing to risk the usual, you will have to settle for the ordinary.", a: "Jim Rohn" },
  { q: "Trust because you are willing to accept the risk, not because it’s safe or certain.", a: "Anonymous" },
  { q: "All our dreams can come true if we have the courage to pursue them.", a: "Walt Disney" },
  { q: "Good things come to those who hustle.", a: "Anaïs Nin" },
  { q: "Success usually comes to those who are too busy to be looking for it.", a: "Henry David Thoreau" },
  { q: "If you cannot do great things, do small things in a great way.", a: "Napoleon Hill" },
  { q: "Success is not how high you have climbed, but how you make a difference to the world.", a: "Roy T. Bennett" },
  { q: "Courage is resistance to fear, mastery of fear—not absence of fear.", a: "Mark Twain" },
  { q: "Work hard in silence, let your success be your noise.", a: "Frank Ocean" },
  { q: "The secret to getting ahead is getting started.", a: "Mark Twain" },
  { q: "Don’t be pushed around by the fears in your mind. Be led by the dreams in your heart.", a: "Roy T. Bennett" },
  { q: "You don’t have to be great to start, but you have to start to be great.", a: "Zig Ziglar" },
  { q: "A journey of a thousand miles begins with a single step.", a: "Lao Tzu" },
  { q: "Everything you’ve ever wanted is on the other side of fear.", a: "George Addair" },
  { q: "Do what is right, not what is easy nor what is popular.", a: "Roy T. Bennett" },
  { q: "Success is liking yourself, liking what you do, and liking how you do it.", a: "Maya Angelou" },
  { q: "Don’t count the days, make the days count.", a: "Muhammad Ali" },
  { q: "I never dreamed about success. I worked for it.", a: "Estee Lauder" },
  { q: "Your limitation—it’s only your imagination.", a: "Anonymous" },
  { q: "Push harder than yesterday if you want a different tomorrow.", a: "Anonymous" },
];

export default function QuoteOfTheDay() {
  const [quoteData, setQuoteData] = useState(null);

  const fetchQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuoteData(quotes[randomIndex]);
  };

  useEffect(() => {
    fetchQuote(); // show one at first render
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md max-w-xl mx-auto text-center transition-colors duration-300">
      <h2 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-100">
        📜 Quote of the Day
      </h2>

      {quoteData && (
        <>
          <p className="italic text-gray-700 dark:text-gray-300">
            "{quoteData.q}"
          </p>
          <p className="mt-2 font-semibold text-gray-800 dark:text-gray-100">
            — {quoteData.a}
          </p>
        </>
      )}

      <button
        onClick={fetchQuote}
        className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        New Quote
      </button>
    </div>
  );
}
