import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const GamesPage: React.FC = () => {
  const trendingGames = [
    {
      id: '1',
      name: 'BGMI (Battlegrounds Mobile India)',
      description: 'India\'s most popular battle royale mobile game with intense 100-player matches.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      genre: 'Battle Royale',
      publisher: 'Krafton',
      playerCount: 2500000,
      isActive: true,
      platform: 'Mobile',
      trending: true,
    },
    {
      id: '2',
      name: 'PUBG Mobile',
      description: 'The global phenomenon battle royale game that started it all.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/578080/header.jpg',
      genre: 'Battle Royale',
      publisher: 'Tencent Games',
      playerCount: 3200000,
      isActive: true,
      platform: 'Mobile',
      trending: true,
    },
    {
      id: '3',
      name: 'Fortnite',
      description: 'Build, battle, and be the last one standing in this creative battle royale.',
      thumbnail: 'https://cdn1.epicgames.com/offer/fn/Blade_2560x1440_2560x1440-95718a8046a942675a0bc4d27560e2bb',
      genre: 'Battle Royale',
      publisher: 'Epic Games',
      playerCount: 1800000,
      isActive: true,
      platform: 'Cross-Platform',
      trending: true,
    },
    {
      id: '4',
      name: 'Free Fire',
      description: 'Fast-paced 10-minute battle royale game optimized for mobile devices.',
      thumbnail: 'https://ffsupport.garena.com/hc/theming_assets/01HYDMRQQE3D4B87TSHW9SM271',
      genre: 'Battle Royale',
      publisher: 'Garena',
      playerCount: 2800000,
      isActive: true,
      platform: 'Mobile',
      trending: true,
    },
  ];
  
  const mobileGames = [
    {
      id: '5',
      name: 'Call of Duty: Mobile',
      description: 'Console-quality FPS experience optimized for mobile devices with multiple game modes.',
      thumbnail: 'https://www.callofduty.com/content/dam/atvi/callofduty/cod-touchui/blog/body/codm/CODM-S7ANNOUNCE-TOUT.jpg',
      genre: 'FPS',
      publisher: 'Activision',
      playerCount: 1500000,
      isActive: true,
      platform: 'Mobile',
    },
    {
      id: '6',
      name: 'Clash Royale',
      description: 'Real-time strategy game combining collectible cards with tower defense mechanics.',
      thumbnail: 'https://i.ytimg.com/vi/uWsQ5IWVilM/maxresdefault.jpg',
      genre: 'Strategy',
      publisher: 'Supercell',
      playerCount: 850000,
      isActive: true,
      platform: 'Mobile',
    },
    {
      id: '7',
      name: 'Mobile Legends: Bang Bang',
      description: '5v5 MOBA designed specifically for mobile with fast-paced 10-minute matches.',
      thumbnail: 'https://rog-forum.asus.com/t5/image/serverpage/image-id/84100i044471BD6DCCB42A/image-size/large?v=v2&px=999',
      genre: 'MOBA',
      publisher: 'Moonton',
      playerCount: 2100000,
      isActive: true,
      platform: 'Mobile',
    },
    {
      id: '8',
      name: 'Clash of Clans',
      description: 'Build your village, raise a clan, and compete in epic Clan Wars.',
      thumbnail: 'https://catholicgamereviews.com/wp-content/uploads/2021/11/CoCloading.jpg',
      genre: 'Strategy',
      publisher: 'Supercell',
      playerCount: 950000,
      isActive: true,
      platform: 'Mobile',
    },
    {
      id: '9',
      name: 'Wild Rift',
      description: 'League of Legends: Wild Rift brings the authentic MOBA experience to mobile.',
      thumbnail: 'https://marksangryreview.com/wp-content/uploads/2023/09/Wild-Rift.jpg',
      genre: 'MOBA',
      publisher: 'Riot Games',
      playerCount: 1200000,
      isActive: true,
      platform: 'Mobile',
    },
    {
      id: '10',
      name: 'Brawl Stars',
      description: 'Fast-paced 3v3 multiplayer and battle royale made for mobile.',
      thumbnail: 'https://i0.wp.com/mobilegamer.biz/wp-content/uploads/2022/12/Brawl-Stars-Supercell.jpg?w=1982&ssl=1',
      genre: 'Action',
      publisher: 'Supercell',
      playerCount: 780000,
      isActive: true,
      platform: 'Mobile',
    },
  ];
  
  const pcGames = [
    {
      id: '11',
      name: 'Counter-Strike 2',
      description: 'The legendary tactical FPS returns with enhanced graphics and gameplay.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg',
      genre: 'FPS',
      publisher: 'Valve',
      playerCount: 850000,
      isActive: true,
      platform: 'PC',
    },
    {
      id: '12',
      name: 'Valorant',
      description: 'Tactical 5v5 character-based shooter from Riot Games.',
      thumbnail: 'https://cmsassets.rgpub.io/sanity/images/dsfx7636/news/e1ba56c2480992f0e85b03258b12647e03222869-854x484.png?auto=format&fit=crop&q=80&h=480&w=854&crop=center',
      genre: 'FPS',
      publisher: 'Riot Games',
      playerCount: 750000,
      isActive: true,
      platform: 'PC',
    },
    {
      id: '13',
      name: 'League of Legends',
      description: 'The world\'s most popular MOBA game with strategic team-based gameplay.',
      thumbnail: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_0.jpg',
      genre: 'MOBA',
      publisher: 'Riot Games',
      playerCount: 1200000,
      isActive: true,
      platform: 'PC',
    },
    {
      id: '14',
      name: 'Dota 2',
      description: 'Complex MOBA with the biggest prize pools in esports history.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/570/header.jpg',
      genre: 'MOBA',
      publisher: 'Valve',
      playerCount: 400000,
      isActive: true,
      platform: 'PC',
    },
    {
      id: '15',
      name: 'Apex Legends',
      description: 'Hero-based battle royale with unique character abilities and fast-paced combat.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1172470/header.jpg',
      genre: 'Battle Royale',
      publisher: 'EA',
      playerCount: 650000,
      isActive: true,
      platform: 'PC',
    },
    {
      id: '16',
      name: 'Rocket League',
      description: 'Soccer meets driving in this unique vehicular sports game.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/252950/header.jpg',
      genre: 'Sports',
      publisher: 'Psyonix',
      playerCount: 320000,
      isActive: true,
      platform: 'PC',
    },
  ];
  
  const consoleGames = [
    {
      id: '17',
      name: 'FIFA 24',
      description: 'The ultimate football simulation with realistic gameplay and updated rosters.',
      thumbnail: 'https://gmedia.playstation.com/is/image/SIEPDC/fc-25-standard-keyart-01-en-04sep24?$1600px$',
      genre: 'Sports',
      publisher: 'EA Sports',
      playerCount: 580000,
      isActive: true,
      platform: 'PlayStation',
    },
    {
      id: '18',
      name: 'Call of Duty: Modern Warfare III',
      description: 'Intense multiplayer combat with cutting-edge graphics and gameplay.',
      thumbnail: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/3595270/7d0f21912a075c33bbb5ea558100e187ceb234ac/header.jpg?t=1753807704',
      genre: 'FPS',
      publisher: 'Activision',
      playerCount: 920000,
      isActive: true,
      platform: 'PlayStation',
    },
    {
      id: '19',
      name: 'Gran Turismo 7',
      description: 'The ultimate racing simulator with stunning visuals and realistic physics.',
      thumbnail: 'https://i.ytimg.com/vi/sN3Qq25ODFc/maxresdefault.jpg',
      genre: 'Racing',
      publisher: 'Sony Interactive',
      playerCount: 280000,
      isActive: true,
      platform: 'PlayStation',
    },
    {
      id: '20',
      name: 'Street Fighter 6',
      description: 'The legendary fighting game series returns with new mechanics and characters.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1364780/header.jpg',
      genre: 'Fighting',
      publisher: 'Capcom',
      playerCount: 180000,
      isActive: true,
      platform: 'PlayStation',
    },
    {
      id: '21',
      name: 'Tekken 8',
      description: 'Next-generation fighting with incredible graphics and fluid combat.',
      thumbnail: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg',
      genre: 'Fighting',
      publisher: 'Bandai Namco',
      playerCount: 220000,
      isActive: true,
      platform: 'PlayStation',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold theme-text-primary mb-4">Supported Games</h1>
        <p className="theme-text-secondary">
          Compete in tournaments across the most popular esports titles
        </p>
      </div>

      {/* Trending Games Section */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold theme-text-primary">🔥 Trending Games</h2>
          <span className="bg-primary-orange text-white px-3 py-1 rounded-full text-sm font-semibold">
            HOT
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group relative overflow-hidden"
            >
              <Link to={`/games/${game.id}`} className="block cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={game.thumbnail}
                  alt={game.name}
                  className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    TRENDING
                  </span>
                  <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    ACTIVE
                  </span>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="bg-black/70 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {game.platform}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold theme-text-primary group-hover:text-primary-orange transition-colors line-clamp-1">
                  {game.name}
                </h3>
                
                <p className="theme-text-secondary text-sm line-clamp-2">
                  {game.description}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <span className="theme-text-secondary theme-bg-primary px-2 py-1 rounded-full">
                    {game.genre}
                  </span>
                  <span className="text-primary-orange font-semibold">
                    {game.playerCount.toLocaleString()}
                  </span>
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mobile Games Section */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold theme-text-primary">📱 Mobile Games</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mobileGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group"
            >
              <Link to={`/games/${game.id}`} className="block cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={game.thumbnail}
                  alt={game.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    ACTIVE
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {game.platform}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold theme-text-primary group-hover:text-primary-orange transition-colors">
                  {game.name}
                </h3>
                
                <p className="theme-text-secondary text-sm">
                  {game.description}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <span className="theme-text-secondary theme-bg-primary px-3 py-1 rounded-full">
                    {game.genre}
                  </span>
                  <span className="text-primary-orange font-semibold">
                    {game.playerCount.toLocaleString()} players
                  </span>
                </div>

                <div className="pt-2 border-t theme-border">
                  <p className="theme-text-secondary text-sm">
                    Publisher: {game.publisher}
                  </p>
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* PC Games Section */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold theme-text-primary">💻 PC Games</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pcGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group"
            >
              <Link to={`/games/${game.id}`} className="block cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={game.thumbnail}
                  alt={game.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    ACTIVE
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {game.platform}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold theme-text-primary group-hover:text-primary-orange transition-colors">
                  {game.name}
                </h3>
                
                <p className="theme-text-secondary text-sm">
                  {game.description}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <span className="theme-text-secondary theme-bg-primary px-3 py-1 rounded-full">
                    {game.genre}
                  </span>
                  <span className="text-primary-orange font-semibold">
                    {game.playerCount.toLocaleString()} players
                  </span>
                </div>

                <div className="pt-2 border-t theme-border">
                  <p className="theme-text-secondary text-sm">
                    Publisher: {game.publisher}
                  </p>
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Console Games Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-2xl font-bold theme-text-primary">🎮 PlayStation Games</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {consoleGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card group"
            >
              <Link to={`/games/${game.id}`} className="block cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4">
                <img
                  src={game.thumbnail}
                  alt={game.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    ACTIVE
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-purple-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {game.platform}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-bold theme-text-primary group-hover:text-primary-orange transition-colors">
                  {game.name}
                </h3>
                
                <p className="theme-text-secondary text-sm">
                  {game.description}
                </p>

                <div className="flex items-center justify-between text-sm">
                  <span className="theme-text-secondary theme-bg-primary px-3 py-1 rounded-full">
                    {game.genre}
                  </span>
                  <span className="text-primary-orange font-semibold">
                    {game.playerCount.toLocaleString()} players
                  </span>
                </div>

                <div className="pt-2 border-t theme-border">
                  <p className="theme-text-secondary text-sm">
                    Publisher: {game.publisher}
                  </p>
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};