import React, { useState, useEffect, useRef } from 'react';
import { Search, Wallet, TrendingUp, Eye, Heart, Share2, Filter, Grid, List } from 'lucide-react';

// Mock NFT data
const mockNFTs = [
  {
    id: 1,
    name: "Cyber Punk #2847",
    collection: "CyberPunks",
    price: "2.5 ETH",
    image: "https://picsum.photos/400/400?random=1",
    creator: "0x7a2b...4f9e",
    views: 1247,
    likes: 89,
    trending: true,
    rarity: "Epic"
  },
  {
    id: 2,
    name: "Digital Dreams #156",
    collection: "Digital Dreams",
    price: "1.8 ETH",
    image: "https://picsum.photos/400/400?random=2",
    creator: "0x9c8d...2a1b",
    views: 932,
    likes: 156,
    trending: true,
    rarity: "Rare"
  },
  {
    id: 3,
    name: "Neon Nights #0042",
    collection: "Neon Collection",
    price: "3.2 ETH",
    image: "https://picsum.photos/400/400?random=3",
    creator: "0x1f3e...8d9c",
    views: 2134,
    likes: 234,
    trending: false,
    rarity: "Legendary"
  },
  {
    id: 4,
    name: "Quantum Art #789",
    collection: "Quantum Series",
    price: "0.9 ETH",
    image: "https://picsum.photos/400/400?random=4",
    creator: "0x4b7a...3e2f",
    views: 743,
    likes: 67,
    trending: true,
    rarity: "Common"
  },
  {
    id: 5,
    name: "Abstract Vision #234",
    collection: "Vision Collection",
    price: "1.5 ETH",
    image: "https://picsum.photos/400/400?random=5",
    creator: "0x6c9e...1a4d",
    views: 1456,
    likes: 198,
    trending: false,
    rarity: "Epic"
  },
  {
    id: 6,
    name: "Future Scape #567",
    collection: "Future Series",
    price: "2.1 ETH",
    image: "https://picsum.photos/400/400?random=6",
    creator: "0x8d2f...5b9c",
    views: 891,
    likes: 123,
    trending: true,
    rarity: "Rare"
  }
];

const Advanced3DCard = ({ nft, viewMode }) => {
  const [liked, setLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateX = (e.clientY - centerY) / 10;
    const rotateY = (centerX - e.clientX) / 10;
    
    setMousePosition({ x: rotateY, y: rotateX });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
  };

  const getRarityColor = (rarity) => {
    switch(rarity) {
      case 'Legendary': return 'from-yellow-400 to-orange-500';
      case 'Epic': return 'from-purple-400 to-pink-500';
      case 'Rare': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getRarityGlow = (rarity) => {
    switch(rarity) {
      case 'Legendary': return 'shadow-yellow-500/50';
      case 'Epic': return 'shadow-purple-500/50';
      case 'Rare': return 'shadow-blue-500/50';
      default: return 'shadow-gray-500/50';
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-gray-800 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
        <div className="flex items-center space-x-4">
          <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <img 
              src={nft.image} 
              alt={nft.name}
              className="w-full h-full object-cover"
              onLoad={() => setImageLoaded(true)}
            />
            {nft.trending && (
              <div className="absolute top-1 right-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full p-1">
                <TrendingUp className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          
          <div className="flex-grow">
            <h3 className="text-white font-semibold text-lg hover:text-purple-400 transition-colors cursor-pointer">
              {nft.name}
            </h3>
            <p className="text-gray-400 text-sm">{nft.collection}</p>
            <p className="text-gray-500 text-xs">by {nft.creator}</p>
          </div>
          
          <div className="text-right">
            <p className="text-green-400 font-bold text-lg">{nft.price}</p>
            <div className="flex items-center space-x-3 text-gray-400 text-sm mt-1">
              <span className="flex items-center">
                <Eye className="w-4 h-4 mr-1" />
                {nft.views}
              </span>
              <span className="flex items-center">
                <Heart className="w-4 h-4 mr-1" />
                {nft.likes}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={cardRef}
      className="relative perspective-1000 group"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Floating particles effect */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none z-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-60 animate-ping"
              style={{
                left: `${20 + i * 10}%`,
                top: `${20 + (i * 15) % 60}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>
      )}

      {/* Glow effect */}
      <div 
        ref={glowRef}
        className={`absolute -inset-1 bg-gradient-to-r ${getRarityColor(nft.rarity)} rounded-2xl blur opacity-0 transition-opacity duration-500 ${
          isHovered ? 'opacity-30' : 'opacity-0'
        }`}
      />

      {/* Main card */}
      <div 
        className={`relative bg-gray-900/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 transition-all duration-500 preserve-3d ${
          isHovered ? `shadow-2xl ${getRarityGlow(nft.rarity)}` : 'shadow-lg'
        }`}
        style={{
          transform: `rotateY(${mousePosition.x}deg) rotateX(${mousePosition.y}deg) ${
            isHovered ? 'translateZ(20px) scale(1.02)' : 'translateZ(0px)'
          }`
        }}
      >
        {/* Image Container with 3D depth */}
        <div className="relative aspect-square overflow-hidden">
          {/* Background depth layers */}
          <div 
            className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20"
            style={{
              transform: `translateZ(-10px) scale(1.1)`,
              opacity: isHovered ? 0.8 : 0.3
            }}
          />
          
          <img 
            src={nft.image} 
            alt={nft.name}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isHovered ? 'scale-105 brightness-110' : 'scale-100'
            } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            style={{
              transform: `translateZ(10px)`
            }}
          />
          
          {/* Loading placeholder */}
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20 animate-pulse" />
          )}
          
          {/* Rarity badge with glow */}
          <div className={`absolute top-3 left-3 bg-gradient-to-r ${getRarityColor(nft.rarity)} rounded-full px-3 py-1 text-xs font-bold text-white ${
            isHovered ? 'animate-pulse' : ''
          }`}
          style={{ transform: 'translateZ(15px)' }}>
            {nft.rarity}
          </div>
          
          {/* Trending badge */}
          {nft.trending && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full px-2 py-1 text-xs font-semibold text-white flex items-center"
            style={{ transform: 'translateZ(15px)' }}>
              <TrendingUp className="w-3 h-3 mr-1" />
              HOT
            </div>
          )}
          
          {/* Hover overlay with 3D buttons */}
          <div 
            className={`absolute inset-0 bg-black/60 transition-opacity duration-300 flex items-center justify-center ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ transform: 'translateZ(20px)' }}
          >
            <div className="flex space-x-4">
              <button 
                className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
                style={{ transform: 'translateZ(25px)' }}
              >
                <Eye className="w-6 h-6 text-white drop-shadow-lg" />
              </button>
              <button 
                onClick={() => setLiked(!liked)}
                className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all duration-300 transform hover:scale-110 hover:-rotate-12"
                style={{ transform: 'translateZ(25px)' }}
              >
                <Heart className={`w-6 h-6 drop-shadow-lg ${liked ? 'text-red-500 fill-red-500' : 'text-white'}`} />
              </button>
              <button 
                className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
                style={{ transform: 'translateZ(25px)' }}
              >
                <Share2 className="w-6 h-6 text-white drop-shadow-lg" />
              </button>
            </div>
          </div>

          {/* Holographic effect overlay */}
          <div 
            className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 ${
              isHovered ? 'opacity-100' : ''
            }`}
            style={{
              transform: `translateX(${mousePosition.x * 2}px) translateY(${mousePosition.y * 2}px) translateZ(5px)`,
              background: `linear-gradient(${45 + mousePosition.x}deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)`
            }}
          />
        </div>
        
        {/* Card content with 3D effect */}
        <div 
          className="p-6 relative"
          style={{ transform: 'translateZ(15px)' }}
        >
          <div className="flex justify-between items-start mb-3">
            <h3 className={`text-white font-bold text-xl transition-colors cursor-pointer truncate ${
              isHovered ? 'text-purple-300' : ''
            }`}>
              {nft.name}
            </h3>
            <span className={`font-bold text-xl ml-2 transition-colors ${
              isHovered ? 'text-green-300' : 'text-green-400'
            }`}>
              {nft.price}
            </span>
          </div>
          
          <p className="text-gray-300 text-sm mb-1 font-medium">{nft.collection}</p>
          <p className="text-gray-400 text-xs mb-4">by {nft.creator}</p>
          
          <div className="flex items-center justify-between text-gray-300 text-sm">
            <span className="flex items-center bg-gray-800/50 rounded-full px-3 py-1">
              <Eye className="w-4 h-4 mr-2" />
              {nft.views.toLocaleString()}
            </span>
            <span className="flex items-center bg-gray-800/50 rounded-full px-3 py-1">
              <Heart className="w-4 h-4 mr-2" />
              {nft.likes}
            </span>
          </div>

          {/* Animated border */}
          <div className={`absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-500 ${
            isHovered ? `border-gradient bg-gradient-to-r ${getRarityColor(nft.rarity)} p-0.5` : ''
          }`} />
        </div>
      </div>
    </div>
  );
};

const FloatingParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-purple-400/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float-${i % 3} ${4 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );
};

const WalletConnect = ({ onConnect, connected }) => {
  return (
    <button 
      onClick={onConnect}
      className={`px-8 py-4 rounded-2xl font-bold transition-all duration-500 flex items-center space-x-3 transform hover:scale-105 ${
        connected 
          ? 'bg-gradient-to-r from-green-500/20 to-emerald-600/20 text-green-300 border-2 border-green-500/50 shadow-lg shadow-green-500/25' 
          : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-2xl hover:shadow-purple-500/50'
      }`}
    >
      <Wallet className="w-6 h-6" />
      <span>{connected ? 'Wallet Connected' : 'Connect Wallet'}</span>
    </button>
  );
};

export default function NFTGallery() {
  const [nfts, setNfts] = useState(mockNFTs);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [walletConnected, setWalletConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  const filteredNFTs = nfts.filter(nft => {
    const matchesSearch = nft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         nft.collection.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'trending' && nft.trending) ||
                         (filter === 'owned' && walletConnected);
    
    return matchesSearch && matchesFilter;
  });

  const handleWalletConnect = () => {
    setLoading(true);
    setTimeout(() => {
      setWalletConnected(!walletConnected);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 relative overflow-hidden">
      {/* Enhanced animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <FloatingParticles />

      <div className="relative z-10">
        {/* Enhanced Header */}
        <header className="border-b border-gray-800/50 backdrop-blur-sm bg-gray-900/40">
          <div className="container mx-auto px-6 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-5xl font-black text-white mb-3">
                  NFT <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 animate-pulse">Gallery</span>
                </h1>
                <p className="text-gray-300 text-lg">Discover extraordinary digital art in immersive 3D</p>
              </div>
              <WalletConnect onConnect={handleWalletConnect} connected={walletConnected} />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-12">
          {/* Enhanced Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-6 mb-12">
            <div className="relative flex-grow">
              <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <input
                type="text"
                placeholder="Search the metaverse for NFTs, collections, creators..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-900/60 border-2 border-gray-700 rounded-2xl pl-16 pr-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-all duration-300 backdrop-blur-sm text-lg shadow-xl"
              />
            </div>
            
            <div className="flex items-center space-x-6">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-gray-900/60 border-2 border-gray-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-all duration-300 backdrop-blur-sm shadow-xl text-lg"
              >
                <option value="all">All NFTs</option>
                <option value="trending">🔥 Trending</option>
                {walletConnected && <option value="owned">My Collection</option>}
              </select>
              
              <div className="flex rounded-2xl border-2 border-gray-700 bg-gray-900/60 backdrop-blur-sm overflow-hidden shadow-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-4 transition-all duration-300 ${
                    viewMode === 'grid' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <Grid className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-4 transition-all duration-300 ${
                    viewMode === 'list' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <List className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>

          {/* Enhanced Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Total NFTs', value: filteredNFTs.length, color: 'purple', icon: '🎨' },
              { label: 'Trending', value: filteredNFTs.filter(nft => nft.trending).length, color: 'pink', icon: '🔥' },
              { label: 'Total Views', value: filteredNFTs.reduce((sum, nft) => sum + nft.views, 0).toLocaleString(), color: 'blue', icon: '👁️' },
              { label: 'Total Likes', value: filteredNFTs.reduce((sum, nft) => sum + nft.likes, 0).toLocaleString(), color: 'green', icon: '❤️' }
            ].map((stat, index) => (
              <div key={index} className="bg-gray-900/40 backdrop-blur-sm rounded-2xl p-8 border-2 border-gray-800 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 transform hover:scale-105">
                <div className="text-3xl mb-3">{stat.icon}</div>
                <h3 className="text-gray-300 text-sm font-bold mb-2 uppercase tracking-wide">{stat.label}</h3>
                <p className={`text-3xl font-black text-${stat.color}-400`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Enhanced NFT Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-32">
              <div className="text-center">
                <div className="w-24 h-24 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin mx-auto mb-6" />
                <p className="text-gray-300 text-xl">Loading incredible NFTs...</p>
              </div>
            </div>
          ) : (
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              : "space-y-6"
            }>
              {filteredNFTs.map(nft => (
                <Advanced3DCard key={nft.id} nft={nft} viewMode={viewMode} />
              ))}
            </div>
          )}

          {filteredNFTs.length === 0 && !loading && (
            <div className="text-center py-32">
              <div className="text-8xl mb-6">🎨</div>
              <h3 className="text-4xl font-bold text-white mb-4">No NFTs Found</h3>
              <p className="text-gray-400 text-xl">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </main>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .preserve-3d {
          transform-style: preserve-3d;
        }

        @keyframes float-0 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes float-1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(90deg); }
        }
        
        @keyframes float-2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(270deg); }
        }
      `}</style>
    </div>
  );
}