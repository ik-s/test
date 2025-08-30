// API 서비스 파일
// 실제 백엔드 연동 시 사용할 API 함수들과 더미 데이터를 제공합니다.

export interface Event {
  id: number;
  title: string;
  status: 'active' | 'upcoming' | 'ended' | 'draft';
  startDate: string;
  endDate: string;
  participants: number;
  maxParticipants: number;
  organization: string;
  description: string;
}

export interface User {
  id: number;
  email: string;
  role: string;
  createdAt: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface SignupResponse {
  user: User;
}

// 더미 데이터 정의
const dummyEvents: Event[] = [
  {
    id: 1,
    title: '2025년 신년 경품 이벤트',
    status: 'active',
    startDate: '2025-01-15',
    endDate: '2025-01-15',
    participants: 1247,
    maxParticipants: 2000,
    organization: '모나드 테크',
    description: '새해를 맞이하여 진행하는 특별한 경품 이벤트입니다.'
  },
  {
    id: 2,
    title: '봄맞이 쇼핑몰 이벤트',
    status: 'upcoming',
    startDate: '2025-03-01',
    endDate: '2025-03-31',
    participants: 0,
    maxParticipants: 1000,
    organization: '모나드 테크',
    description: '봄 시즌을 맞이한 쇼핑몰 특별 이벤트입니다.'
  },
  {
    id: 3,
    title: '여름 휴가 특별 이벤트',
    status: 'ended',
    startDate: '2024-07-15',
    endDate: '2024-08-15',
    participants: 2156,
    maxParticipants: 3000,
    organization: '모나드 테크',
    description: '여름 휴가 시즌을 위한 특별한 이벤트였습니다.'
  },
  {
    id: 4,
    title: '가을 문화 축제',
    status: 'draft',
    startDate: '2025-09-01',
    endDate: '2025-09-30',
    participants: 0,
    maxParticipants: 1500,
    organization: '모나드 테크',
    description: '가을 문화 축제와 함께하는 특별 이벤트입니다.'
  }
];

const dummyUser: User = {
  id: 1,
  email: 'admin@monad.com',
  role: 'admin',
  createdAt: new Date().toISOString()
};

// API 설정
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api';
const USE_DUMMY_DATA = !process.env.REACT_APP_API_BASE_URL || process.env.REACT_APP_USE_DUMMY_DATA === 'true';

// API 응답 타입
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  dataSource?: 'api' | 'dummy';
}

// 로그인 API
export const login = async (email: string, password: string): Promise<ApiResponse<LoginResponse>> => {
  try {
    console.log('🔐 로그인 API 호출 시도...');
    
    if (USE_DUMMY_DATA) {
      // 더미 데이터 사용
      console.log('📝 더미 데이터로 로그인 처리');
      await new Promise(resolve => setTimeout(resolve, 1000)); // 로딩 시뮬레이션
      
      return {
        success: true,
        data: {
          token: 'dummy-token-' + Date.now(),
          user: { ...dummyUser, email }
        },
        message: '더미 데이터로 로그인되었습니다.',
        dataSource: 'dummy'
      };
    }

    // 실제 API 호출
    console.log('🌐 실제 API 호출 중...');
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ API 로그인 성공');
    
    return {
      success: true,
      data: result.data || result,
      message: '로그인에 성공했습니다.',
      dataSource: 'api'
    };

  } catch (error) {
    console.error('❌ API 로그인 실패:', error);
    console.log('🔄 더미 데이터로 폴백...');
    
    // API 실패 시 더미 데이터로 폴백
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      data: {
        token: 'fallback-token-' + Date.now(),
        user: { ...dummyUser, email }
      },
      message: 'API 연결에 실패하여 더미 데이터로 로그인됩니다.',
      dataSource: 'dummy'
    };
  }
};

// 회원가입 API
export const signup = async (email: string, password: string): Promise<ApiResponse<SignupResponse>> => {
  try {
    console.log('📝 회원가입 API 호출 시도...');
    
    if (USE_DUMMY_DATA) {
      // 더미 데이터 사용
      console.log('📝 더미 데이터로 회원가입 처리');
      await new Promise(resolve => setTimeout(resolve, 1500)); // 로딩 시뮬레이션
      
      return {
        success: true,
        data: {
          user: { ...dummyUser, email }
        },
        message: '더미 데이터로 회원가입되었습니다.',
        dataSource: 'dummy'
      };
    }

    // 실제 API 호출
    console.log('🌐 실제 API 호출 중...');
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ API 회원가입 성공');
    
    return {
      success: true,
      data: result.data || result,
      message: '회원가입에 성공했습니다.',
      dataSource: 'api'
    };

  } catch (error) {
    console.error('❌ API 회원가입 실패:', error);
    console.log('🔄 더미 데이터로 폴백...');
    
    // API 실패 시 더미 데이터로 폴백
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      data: {
        user: { ...dummyUser, email }
      },
      message: 'API 연결에 실패하여 더미 데이터로 회원가입됩니다.',
      dataSource: 'dummy'
    };
  }
};

// 이벤트 목록 조회 API
export const fetchEvents = async (): Promise<ApiResponse<Event[]>> => {
  try {
    console.log('📋 이벤트 목록 API 호출 시도...');
    
    if (USE_DUMMY_DATA) {
      // 더미 데이터 사용
      console.log('📝 더미 데이터로 이벤트 목록 처리');
      await new Promise(resolve => setTimeout(resolve, 800)); // 로딩 시뮬레이션
      
      return {
        success: true,
        data: dummyEvents,
        message: '더미 데이터를 사용합니다.',
        dataSource: 'dummy'
      };
    }

    // 실제 API 호출
    console.log('🌐 실제 API 호출 중...');
    const token = localStorage.getItem('adminToken');
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ API 이벤트 목록 조회 성공');
    
    return {
      success: true,
      data: result.data || result,
      message: '이벤트 목록을 성공적으로 불러왔습니다.',
      dataSource: 'api'
    };

  } catch (error) {
    console.error('❌ API 이벤트 목록 조회 실패:', error);
    console.log('🔄 더미 데이터로 폴백...');
    
    // API 실패 시 더미 데이터로 폴백
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      data: dummyEvents,
      message: 'API 연결에 실패하여 더미 데이터를 사용합니다.',
      dataSource: 'dummy'
    };
  }
};

// 이벤트 생성 API
export const createEvent = async (eventData: Partial<Event>): Promise<ApiResponse<Event>> => {
  try {
    console.log('➕ 이벤트 생성 API 호출 시도...');
    
    if (USE_DUMMY_DATA) {
      // 더미 데이터 사용
      console.log('📝 더미 데이터로 이벤트 생성');
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newEvent: Event = {
        id: Date.now(),
        title: eventData.title || '새 이벤트',
        status: 'draft',
        startDate: eventData.startDate || new Date().toISOString().split('T')[0],
        endDate: eventData.endDate || new Date().toISOString().split('T')[0],
        participants: 0,
        maxParticipants: eventData.maxParticipants || 1000,
        organization: eventData.organization || '모나드 테크',
        description: eventData.description || '새로 생성된 이벤트입니다.'
      };
      
      return {
        success: true,
        data: newEvent,
        message: '더미 데이터로 이벤트가 생성되었습니다.',
        dataSource: 'dummy'
      };
    }

    // 실제 API 호출
    console.log('🌐 실제 API 호출 중...');
    const token = localStorage.getItem('adminToken');
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(eventData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    console.log('✅ API 이벤트 생성 성공');
    
    return {
      success: true,
      data: result.data || result,
      message: '이벤트가 성공적으로 생성되었습니다.',
      dataSource: 'api'
    };

  } catch (error) {
    console.error('❌ API 이벤트 생성 실패:', error);
    console.log('🔄 더미 데이터로 폴백...');
    
    // API 실패 시 더미 데이터로 폴백
    const fallbackEvent: Event = {
      id: Date.now(),
      title: eventData.title || '새 이벤트',
      status: 'draft',
      startDate: eventData.startDate || new Date().toISOString().split('T')[0],
      endDate: eventData.endDate || new Date().toISOString().split('T')[0],
      participants: 0,
      maxParticipants: eventData.maxParticipants || 1000,
      organization: eventData.organization || '모나드 테크',
      description: eventData.description || '새로 생성된 이벤트입니다.'
    };
    
    return {
      success: true,
      data: fallbackEvent,
      message: 'API 연결에 실패하여 더미 데이터로 이벤트가 생성됩니다.',
      dataSource: 'dummy'
    };
  }
};

// API 설정 정보 출력
console.log('🔧 API 설정:', {
  API_BASE_URL,
  USE_DUMMY_DATA,
  REACT_APP_API_BASE_URL: process.env.REACT_APP_API_BASE_URL,
  REACT_APP_USE_DUMMY_DATA: process.env.REACT_APP_USE_DUMMY_DATA
});
