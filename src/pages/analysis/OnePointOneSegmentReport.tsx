import React, { useState } from 'react';
import Layout from '../../components/layout/Layout';
import { ChevronDown, Download } from 'lucide-react';

const OnePointOneSegmentReport: React.FC = () => {
  const [activeSubject, setActiveSubject] = useState('总分');
  
  // Mock data for table columns (Schools/Districts)
  const columns = [
    { id: 'all', name: '全部学校' },
    { id: 'qiwang', name: '启望学校（测试高中）' },
    { id: 'test_suzhou', name: '测试中学苏州校区' },
    { id: 'test_high_1203', name: '测试高中1203' }
  ];

  // Mock data for table rows (Scores)
  const scoreRows = [
    { score: '446及以上', data: { all: { current: 1, total: 1 }, qiwang: { current: 0, total: 0 }, test_suzhou: { current: 1, total: 1 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '446', data: { all: { current: 0, total: 1 }, qiwang: { current: 0, total: 0 }, test_suzhou: { current: 0, total: 1 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '445', data: { all: { current: 0, total: 1 }, qiwang: { current: 0, total: 0 }, test_suzhou: { current: 0, total: 1 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '444', data: { all: { current: 0, total: 1 }, qiwang: { current: 0, total: 0 }, test_suzhou: { current: 0, total: 1 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '443', data: { all: { current: 0, total: 1 }, qiwang: { current: 0, total: 0 }, test_suzhou: { current: 0, total: 1 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '442', data: { all: { current: 1, total: 2 }, qiwang: { current: 1, total: 1 }, test_suzhou: { current: 0, total: 1 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '441', data: { all: { current: 1, total: 3 }, qiwang: { current: 0, total: 1 }, test_suzhou: { current: 1, total: 2 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '440', data: { all: { current: 0, total: 3 }, qiwang: { current: 0, total: 1 }, test_suzhou: { current: 0, total: 2 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '439', data: { all: { current: 3, total: 6 }, qiwang: { current: 2, total: 3 }, test_suzhou: { current: 1, total: 3 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '438', data: { all: { current: 0, total: 6 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 3 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '437', data: { all: { current: 0, total: 6 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 3 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '436', data: { all: { current: 0, total: 6 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 3 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '435', data: { all: { current: 0, total: 6 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 3 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '434', data: { all: { current: 1, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 1, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '433', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '432', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '431', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '430', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '429', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '428', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '427', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '426', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '425', data: { all: { current: 0, total: 7 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 4 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '424', data: { all: { current: 1, total: 8 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 1, total: 5 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '423', data: { all: { current: 0, total: 8 }, qiwang: { current: 0, total: 3 }, test_suzhou: { current: 0, total: 5 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '422', data: { all: { current: 2, total: 10 }, qiwang: { current: 1, total: 4 }, test_suzhou: { current: 1, total: 6 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '421', data: { all: { current: 0, total: 10 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 0, total: 6 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '420', data: { all: { current: 3, total: 13 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 3, total: 9 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '419', data: { all: { current: 0, total: 13 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 0, total: 9 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '418', data: { all: { current: 0, total: 13 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 0, total: 9 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '417', data: { all: { current: 0, total: 13 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 0, total: 9 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '416', data: { all: { current: 0, total: 13 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 0, total: 9 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '415', data: { all: { current: 0, total: 13 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 0, total: 9 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '414', data: { all: { current: 0, total: 13 }, qiwang: { current: 0, total: 4 }, test_suzhou: { current: 0, total: 9 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '413', data: { all: { current: 2, total: 15 }, qiwang: { current: 1, total: 5 }, test_suzhou: { current: 1, total: 10 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '412', data: { all: { current: 0, total: 15 }, qiwang: { current: 0, total: 5 }, test_suzhou: { current: 0, total: 10 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '411', data: { all: { current: 3, total: 18 }, qiwang: { current: 1, total: 6 }, test_suzhou: { current: 2, total: 12 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '410', data: { all: { current: 0, total: 18 }, qiwang: { current: 0, total: 6 }, test_suzhou: { current: 0, total: 12 }, test_high_1203: { current: 0, total: 0 } } },
    { score: '409', data: { all: { current: 1, total: 19 }, qiwang: { current: 0, total: 6 }, test_suzhou: { current: 0, total: 12 }, test_high_1203: { current: 1, total: 1 } } },
    { score: '408', data: { all: { current: 0, total: 19 }, qiwang: { current: 0, total: 6 }, test_suzhou: { current: 0, total: 12 }, test_high_1203: { current: 0, total: 1 } } },
    { score: '407', data: { all: { current: 1, total: 20 }, qiwang: { current: 1, total: 7 }, test_suzhou: { current: 0, total: 12 }, test_high_1203: { current: 0, total: 1 } } },
    { score: '406', data: { all: { current: 0, total: 20 }, qiwang: { current: 0, total: 7 }, test_suzhou: { current: 0, total: 12 }, test_high_1203: { current: 0, total: 1 } } },
    { score: '405', data: { all: { current: 1, total: 21 }, qiwang: { current: 1, total: 8 }, test_suzhou: { current: 0, total: 12 }, test_high_1203: { current: 0, total: 1 } } },
  ];

  const subjects = ['总分', '语文', '数学', '英语', '政治', '历史', '地理', '生物', '技术', '英语外研社'];

  return (
    <Layout>
      <div className="pt-6">
        {/* Top Controls */}
        <div className="flex flex-col space-y-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-gray-600 text-sm">联考类型：</span>
                <div className="relative">
                  <select className="border border-gray-300 rounded px-3 py-1.5 w-32 appearance-none bg-gray-50 text-gray-500 pr-8 text-sm focus:outline-none focus:border-primary cursor-not-allowed" disabled>
                    <option>联考内</option>
                  </select>
                  <ChevronDown className="w-4 h-4 absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>
            </div>
            
            <button className="bg-primary hover:bg-blue-600 text-white px-4 py-1.5 rounded flex items-center space-x-1 transition-colors text-sm">
              <Download className="w-4 h-4" />
              <span>导出</span>
            </button>
          </div>

          {/* Subject Tabs */}
          <div className="flex flex-wrap gap-2">
            {subjects.map((subject) => (
              <button
                key={subject}
                onClick={() => setActiveSubject(subject)}
                className={`px-4 py-1.5 rounded text-sm transition-colors border ${
                  activeSubject === subject
                    ? 'bg-blue-50 border-primary text-primary font-medium'
                    : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        {/* Report Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">一分一段表</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th rowSpan={2} className="px-4 py-3 text-center text-gray-600 font-medium border-r border-gray-200 w-32">
                    分数段(0.5分向上统计)
                  </th>
                  {columns.map((col) => (
                    <th key={col.id} colSpan={2} className="px-4 py-2 text-center text-gray-600 font-medium border-r border-gray-200">
                      {col.name}
                    </th>
                  ))}
                </tr>
                <tr className="bg-gray-50 border-b border-gray-200">
                  {columns.map((col) => (
                    <React.Fragment key={`${col.id}-sub`}>
                      <th className="px-4 py-2 text-center text-gray-500 font-normal border-r border-gray-200 w-24">本段人数</th>
                      <th className="px-4 py-2 text-center text-gray-500 font-normal border-r border-gray-200 w-24">累计人数</th>
                    </React.Fragment>
                  ))}
                </tr>
              </thead>
              <tbody>
                {scoreRows.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 border-b border-gray-100">
                    <td className="px-4 py-3 text-center text-gray-600 font-medium border-r border-gray-100 bg-gray-50/30">
                      {row.score}
                    </td>
                    {columns.map((col) => (
                      <React.Fragment key={`${col.id}-${index}`}>
                        <td className="px-4 py-3 text-center text-gray-600 border-r border-gray-100">
                          {row.data[col.id as keyof typeof row.data].current || '-'}
                        </td>
                        <td className="px-4 py-3 text-center text-gray-600 border-r border-gray-100">
                          {row.data[col.id as keyof typeof row.data].total || '-'}
                        </td>
                      </React.Fragment>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OnePointOneSegmentReport;
