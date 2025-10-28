import { qualitiConfig } from '../../qualiti/config';
import { test, expect } from '../fixtures';

test('qualiti config is correct', () => {
    expect(qualitiConfig.email).toBe('dkidman+5@qualiti.ai');
    expect(qualitiConfig.password).toBeDefined();
});
