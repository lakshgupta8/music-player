import Sidebar from './components/Sidebar';
import NowPlaying from './components/NowPlaying';
import Queue from './components/Queue';
import { MusicProvider } from './MusicContext';

function App() {
  return (
    <MusicProvider>
      <div className="grid grid-cols-[320px_1fr_340px] max-[1200px]:grid-cols-[240px_1fr_0px] max-[1440px]:grid-cols-[280px_1fr_300px] max-[768px]:grid-cols-[0px_1fr_0px] bg-bg-main w-screen h-screen overflow-hidden">
        <Sidebar />
        <NowPlaying />
        <Queue />
      </div>
    </MusicProvider>
  );
}

export default App;
