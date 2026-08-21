import ws from 'k6/ws';
import http from 'k6/http';
import { check, sleep } from 'k6';

// 37. LOAD TESTING
// Measure: RPS, P50 latency, P95 latency, P99 latency, error rate, WebSocket stability

export const options = {
  stages: [
    { duration: '30s', target: 50 }, // Ramp up to 50 concurrent users
    { duration: '1m', target: 100 }, // Ramp up to 100 concurrent users
    { duration: '30s', target: 0 },  // Ramp down to 0
  ],
};

const BASE_URL = __ENV.BASE_URL || 'http://localhost:3000';
const WS_URL = __ENV.WS_URL || 'ws://localhost:3002';

export default function () {
  // 1. Simulate Auth (Login to get JWT)
  // For load testing, we might assume a pre-generated token or use a mock auth endpoint.
  // We will assume a mock login here for simplicity of the test.
  
  const loginRes = http.post(`${BASE_URL}/auth/login`, JSON.stringify({
    email: 'test@example.com',
    password: 'password'
  }), {
    headers: { 'Content-Type': 'application/json' },
  });

  // If login fails (e.g., test user doesn't exist), we can't test WS properly
  // For the sake of the script, we will fallback to a dummy token if login fails
  const token = loginRes.status === 201 ? loginRes.json('access_token') : 'dummy-load-test-token';

  // 2. Connect to WebSocket Gateway
  const url = `${WS_URL}?token=${token}`;
  const params = { tags: { my_tag: 'ws_interview' } };

  const res = ws.connect(url, params, function (socket) {
    socket.on('open', function () {
      console.log('connected');

      // Join an interview
      socket.emit('join_interview', { interviewId: `load-test-int-${__VU}` });
      
      // Wait for INTERVIEW_STARTED event
      socket.setInterval(function timeout() {
        // Simulate sending a ping or audio chunk
        socket.emit('submit_audio', { 
            interviewId: `load-test-int-${__VU}`, 
            questionId: 'test-q-1', 
            audioData: 'mock-binary-data' 
        });
      }, 5000); // every 5 seconds
    });

    socket.on('INTERVIEW_STARTED', function (data) {
      console.log('Interview Started:', data);
    });

    socket.on('ANSWER_EVALUATED', function (data) {
       console.log('Received Evaluation');
       check(data, { 'evaluation has score': (d) => d.score >= 0 });
    });

    socket.on('error', function (e) {
      if (e.error() != 'websocket: close sent') {
        console.log('An unexpected error occurred: ', e.error());
      }
    });

    socket.setTimeout(function () {
      console.log('Closing after 30 seconds');
      socket.close();
    }, 30000);
  });

  check(res, { 'WebSocket connected successfully': (r) => r && r.status === 101 });
}
