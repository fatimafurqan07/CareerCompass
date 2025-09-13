import React, { useState } from 'react';
import { Bookmark, Share2, Download, Edit3, Trash2 } from 'lucide-react';
import type { BookmarkItem } from '../App';

interface BookmarkSystemProps {
  bookmarks: BookmarkItem[];
  onRemoveBookmark: (id: string) => void;
}

const BookmarkSystem: React.FC<BookmarkSystemProps> = ({ bookmarks, onRemoveBookmark }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNotes, setEditNotes] = useState('');
  const [shareMessage, setShareMessage] = useState('');
  const [allBookmarks, setAllBookmarks] = useState(bookmarks);

  const handleEditNotes = (bookmark: BookmarkItem) => {
    setEditingId(bookmark.id);
    setEditNotes(bookmark.notes || '');
  };

  const handleSaveNotes = () => {
    setAllBookmarks(prev =>
      prev.map(b =>
        b.id === editingId ? { ...b, notes: editNotes } : b
      )
    );
    setEditingId(null);
    setEditNotes('');
  };

  const handleShare = () => {
    const shareContent = allBookmarks
      .map(bookmark => `${bookmark.title}: ${bookmark.description}`)
      .join('\n\n');
    
    if (navigator.share) {
      navigator.share({
        title: 'My Career Bookmarks from CareerCompass',
        text: shareContent
      });
    } else {
      navigator.clipboard.writeText(shareContent);
      setShareMessage('Bookmarks copied to clipboard!');
      setTimeout(() => setShareMessage(''), 3000);
    }
  };

  const handleExport = () => {
    const exportData = {
      exportDate: new Date().toISOString(),
      bookmarks: allBookmarks.map(bookmark => ({
        title: bookmark.title,
        description: bookmark.description,
        type: bookmark.type,
        notes: bookmark.notes
      }))
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `careercompass-bookmarks-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const getBadgeText = (type: string) => {
    switch (type) {
      case 'career':
        return '💼 Career';
      case 'multimedia':
        return '🎬 Multimedia Guidance';
      case 'resource':
        return '📚 Resource';
      default:
        return '🔖 Bookmark';
    }
  };

  if (allBookmarks.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Bookmark className="w-10 h-10 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Your Bookmarks</h1>
          <p className="text-slate-600 text-lg mb-8">
            You haven't bookmarked anything yet. Start exploring careers and resources to build your personal collection!
          </p>
          <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
            <h3 className="font-semibold text-blue-800 mb-2">💡 How to bookmark:</h3>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>• Visit the Career Bank and click the bookmark icon on any career</li>
              <li>• Browse the Resource Library and save helpful guides</li>
              <li>• Bookmark multimedia content for future reference</li>
              <li>• Add personal notes to organize your saved items</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">Your Bookmarks</h1>
            <p className="text-slate-600">
              Manage your saved careers, resources, and personal notes. ({allBookmarks.length} items)
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={handleShare}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
            
            <button
              onClick={handleExport}
              className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {shareMessage && (
          <div className="mt-4 p-3 bg-green-100 text-green-700 rounded-lg text-sm">
            {shareMessage}
          </div>
        )}
      </div>

      {/* Bookmarks List */}
      <div className="space-y-4">
        {allBookmarks.map((bookmark) => (
          <div key={bookmark.id} className="bg-gradient-to-br from-purple-300 to-pink-400  rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-slate-800">{bookmark.title}</h3>
                  </div>
                  
                  <p className="text-slate-700 text-sm mb-4 leading-relaxed">
                    {bookmark.description}
                  </p>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => handleEditNotes(bookmark)}
                    className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                    title="Add notes"
                  >
                    <Edit3 className="w-4 h-4 text-white  group-hover:text-blue-600" />
                  </button>
                  
                  <button
                    onClick={() => {
                      onRemoveBookmark(bookmark.id);
                      setAllBookmarks(prev => prev.filter(b => b.id !== bookmark.id));
                    }}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                    title="Remove bookmark"
                  >
                    <Trash2 className="w-4 h-4 text-red  group-hover:text-red-600" />
                  </button>
                </div>
              </div>

              {/* Notes Section */}
              {editingId === bookmark.id ? (
                <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                  <label className="block text-sm font-medium text-yellow-800 mb-2">
                    Personal Notes
                  </label>
                  <textarea
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    className="w-full px-3 py-2 border border-yellow-300 rounded-md focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 outline-none resize-none"
                    rows={3}
                    placeholder="Add your thoughts, reminders, or questions about this item..."
                  />
                  <div className="flex items-center space-x-2 mt-3">
                    <button
                      onClick={handleSaveNotes}
                      className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700 transition-colors"
                    >
                      Save Notes
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1 text-yellow-700 text-sm hover:bg-yellow-100 rounded transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : bookmark.notes && (
                <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                  <h4 className="text-sm font-medium text-slate-700 mb-2">Your Notes:</h4>
                  <p className="text-sm text-slate-600">{bookmark.notes}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Related Suggestions */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border border-blue-200">
        <h2 className="text-xl font-semibold text-slate-800 mb-4">💡 Make the Most of Your Bookmarks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-slate-700 mb-2">Organization Tips:</h3>
            <ul className="text-slate-600 text-sm space-y-1">
              <li>• Add personal notes to remember why you saved each item</li>
              <li>• Regularly review and remove outdated bookmarks</li>
              <li>• Use the export feature to back up your collection</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-slate-700 mb-2">Next Steps:</h3>
            <ul className="text-slate-600 text-sm space-y-1">
              <li>• Research the careers you've bookmarked</li>
              <li>• Create action plans based on saved resources</li>
              <li>• Share relevant bookmarks with friends or mentors</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookmarkSystem;
