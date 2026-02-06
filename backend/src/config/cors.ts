import { CorsOptions } from 'cors';

//console.log(process.argv)

export const corsConfig: CorsOptions = {
  origin: function (origin, callback) {
    const whitelist = [process.env.FRONTEND_URL]
    if (process.argv[2]==='--api'){
      whitelist.push(undefined as string);
    }

    if (whitelist.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
}