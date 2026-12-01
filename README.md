# ML Resources

A free, searchable collection of hand-picked machine learning resources.

**Live site: [ml-resources.vercel.app](https://ml-resources.vercel.app)**

The list is organised into folders:

- Research Papers
- Blogs
- Communities
- Deep Learning
- Machine Learning & Data Analysis
- Reinforcement Learning
- GPU
- Tools and Unsorted

Each entry links straight to the original paper, article, video, course, repository or community. You can search the whole list from the box at the top of the page, and the download button saves everything as a single HTML file you can open offline.

## Adding a resource

All resources live in [`src/types/resource.ts`](src/types/resource.ts) as a nested tree. Add an entry with a unique `id`, a `name`, a `type` (`article`, `video`, `github`, `document`, `discord`, `reddit` or `folder`) and a `url`, under the folder where it fits. Pull requests are welcome.

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The site is built with [Next.js](https://nextjs.org) and deployed on [Vercel](https://vercel.com).

Made by [@flyme2mars](https://x.com/flyme2mars).
