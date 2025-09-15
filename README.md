# XPRIME.TV Recreation.

## A recreatin of the XPRIME.tv streaming website (for personal use) to increase my proficiency in ReactJS and tailwindcss

This Project focuses on recreating a streaming web to reinforce proper usage of modern React practices, including hooks, state, props and functional components. The general idea of the project is mainly to exercise the use of the above mentioned concepts to increase familiarity with how the concepts are implemented in code and how to create web apps that are scalable, maintanable and easily readable.

## How to install this example project using React + Vite

The simplest way to install the necessary dependencies to be able to run this project is explained in the video embedded here.
<a href="https://www.youtube.com/watch?v=w7ejDZ8SWv8&t=4406s" target="_blank">
<img src=" https://img.youtube.com/vi/https://www.youtube.com/watch?v=w7ejDZ8SWv8&t=4406s" alt="Watch this video to learn how to run the app" height="180" border="10" />
</a>

but in summary, you need to install react, and vite (look at the documentation, it explains everything in a simple way) as it is the easiest way to run the app development locally.
Styling used is Tailwindcss with react icons or lucide react for different icons like the play icon or the search icon

1. create a vite project by running npm create vite@latest
2. name your project whatever name
3. navigate to react
4. select javascript only
5. run npm install to get the necessary files

Then install Tailwindcss to the app file, if you are not in the file directory, change directory and navigate to the project file

1. run this line on terminal : npm install tailwindcss @tailwindcss/vite
2. navigate to the vite.config.js file to add the import tailwindcss from '@tailwindcss/vite' firstly
3. then add tailwindcss() as a plugin
4. lastly run the following : @import "tailwindcss"; either on your app.css file or your index.css file just check what style file is linked to your app.jsx file.

## Lastly just run npm run dev on your terminal to see your running app!

## The API used found at TMDB "The Movie Database"

The website is found here <a href="https://www.themoviedb.org/">TMDB</a> where you can sign-up to receive a unique API key to get access to streaming movies if you want to build similar projects.

> > > > > > > 3a32cb8f50ba065403ee109e9a73beabebc407dc
