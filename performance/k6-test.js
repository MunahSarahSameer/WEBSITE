import http from 'k6/http';
import { check } from 'k6';

export let options = {
  vus: 20,
  duration: '30s'
};

export default function () {
  let res = http.get('https://teesurology.org');

  check(res, {
    'fast response': r => r.timings.duration < 2000
  });
}