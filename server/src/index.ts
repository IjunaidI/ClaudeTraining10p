import { createApp } from './app';
import { config } from './config';

createApp().listen(config.port, () => {
  console.log(`Pearl Market API listening on http://localhost:${config.port}`);
});
