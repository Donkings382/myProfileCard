import React from 'react';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import ProfileCard from './ProfileCard';

describe('ProfileCard', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-15T10:00:00'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe('Rendering', () => {
    test('renders the profile card container with correct data-testid', () => {
      render(<ProfileCard />);
      const card = screen.getByTestId('test-profile-card');
      expect(card).toBeInTheDocument();
      expect(card.tagName).toBe('ARTICLE');
      expect(card).toHaveAttribute('role', 'article');
    });

    test('renders the user name with correct data-testid', () => {
      const testName = 'Jane Smith';
      render(<ProfileCard name={testName} />);
      const name = screen.getByTestId('test-user-name');
      expect(name).toBeInTheDocument();
      expect(name.tagName).toBe('H2');
      expect(name).toHaveTextContent(testName);
    });

    test('renders the user bio with correct data-testid', () => {
      const testBio = 'Software engineer passionate about building great products.';
      render(<ProfileCard bio={testBio} />);
      const bio = screen.getByTestId('test-user-bio');
      expect(bio).toBeInTheDocument();
      expect(bio.tagName).toBe('P');
      expect(bio).toHaveTextContent(testBio);
    });

    test('renders the current time with correct data-testid', () => {
      render(<ProfileCard />);
      const time = screen.getByTestId('test-user-time');
      expect(time).toBeInTheDocument();
      expect(time.textContent).toBe(String(Date.now()));
    });

    test('time value equals Date.now()', () => {
      const mockTime = 1739534400000;
      vi.setSystemTime(mockTime);
      render(<ProfileCard />);
      const time = screen.getByTestId('test-user-time');
      expect(parseInt(time.textContent)).toBe(mockTime);
    });

    test('renders the avatar image with correct data-testid', () => {
      const testAvatarUrl = 'https://example.com/avatar.jpg';
      render(<ProfileCard avatarUrl={testAvatarUrl} />);
      const avatar = screen.getByTestId('test-user-avatar');
      expect(avatar).toBeInTheDocument();
      expect(avatar.tagName).toBe('IMG');
      expect(avatar).toHaveAttribute('src', testAvatarUrl);
    });

    test('avatar has alt attribute', () => {
      render(<ProfileCard name="Don kings Ize-iyamu" />);
      const avatar = screen.getByTestId('test-user-avatar');
      expect(avatar).toHaveAttribute('alt', 'Profile photo of Don kings Ize-iyamu');
    });

    test('renders the social links container with correct data-testid', () => {
      render(<ProfileCard />);
      const socialLinks = screen.getByTestId('test-user-social-links');
      expect(socialLinks).toBeInTheDocument();
      expect(socialLinks.tagName).toBe('UL');
    });

    test('renders individual social links with correct data-testid format', () => {
      const socialLinks = [
        { network: 'twitter', url: 'https://twitter.com/donk4692', label: 'Twitter' },
        { network: 'github', url: 'https://github.com/Donkings382', label: 'GitHub' },
        { network: 'linkedin', url: 'https://linkedin.com/in/donkings-ize-iyamu-59b205372', label: 'LinkedIn' }
      ];
      render(<ProfileCard socialLinks={socialLinks} />);
      
      expect(screen.getByTestId('test-user-social-twitter')).toBeInTheDocument();
      expect(screen.getByTestId('test-user-social-github')).toBeInTheDocument();
      expect(screen.getByTestId('test-user-social-linkedin')).toBeInTheDocument();
    });

    test('social links have correct href attributes', () => {
      const socialLinks = [
        { network: 'twitter', url: 'https://twitter.com/donk4692', label: 'Twitter' }
      ];
      render(<ProfileCard socialLinks={socialLinks} />);
      
      const twitterLink = screen.getByTestId('test-user-social-twitter');
      expect(twitterLink).toHaveAttribute('href', 'https://twitter.com/donk4692');
    });

    test('social links open in new tab with rel attribute', () => {
      render(<ProfileCard />);
      const twitterLink = screen.getByTestId('test-user-social-twitter');
      expect(twitterLink).toHaveAttribute('target', '_blank');
      expect(twitterLink).toHaveAttribute('rel', 'noopener noreferrer');
    });

    test('renders the hobbies list with correct data-testid', () => {
      const hobbies = ['Reading', 'Coding', 'Hiking'];
      render(<ProfileCard hobbies={hobbies} />);
      const hobbiesList = screen.getByTestId('test-user-hobbies');
      expect(hobbiesList).toBeInTheDocument();
      expect(hobbiesList.tagName).toBe('UL');
    });

    test('hobbies list contains correct items', () => {
      const hobbies = ['Reading', 'Coding', 'Hiking'];
      render(<ProfileCard hobbies={hobbies} />);
      
      expect(screen.getByText('Reading')).toBeInTheDocument();
      expect(screen.getByText('Coding')).toBeInTheDocument();
      expect(screen.getByText('Hiking')).toBeInTheDocument();
    });

    test('renders the dislikes list with correct data-testid', () => {
      const dislikes = ['Bugs', 'Slow internet'];
      render(<ProfileCard dislikes={dislikes} />);
      const dislikesList = screen.getByTestId('test-user-dislikes');
      expect(dislikesList).toBeInTheDocument();
      expect(dislikesList.tagName).toBe('UL');
    });

    test('dislikes list contains correct items', () => {
      const dislikes = ['Bugs', 'Slow internet'];
      render(<ProfileCard dislikes={dislikes} />);
      
      expect(screen.getByText('Bugs')).toBeInTheDocument();
      expect(screen.getByText('Slow internet')).toBeInTheDocument();
    });
  });

  describe('Time Updates', () => {
    test('time updates after interval passes', async () => {
      render(<ProfileCard updateTimeInterval={1000} />);
      const timeElement = screen.getByTestId('test-user-time');
      const initialTime = parseInt(timeElement.textContent);
      
      // Advance time by 2 seconds
      await vi.advanceTimersByTimeAsync(2000);
      
      const newTime = parseInt(timeElement.textContent);
      expect(newTime).toBeGreaterThan(initialTime);
      expect(newTime - initialTime).toBeGreaterThanOrEqual(2000);
    });
  });

  describe('Accessibility', () => {
    test('profile card has aria-label', () => {
      render(<ProfileCard />);
      const card = screen.getByTestId('test-profile-card');
      expect(card).toHaveAttribute('aria-label', 'User profile card');
    });

    test('time section has aria-live attribute', () => {
      render(<ProfileCard />);
      const timeSection = screen.getByTestId('test-user-time').closest('[aria-live]');
      expect(timeSection).toHaveAttribute('aria-live', 'polite');
    });

    test('time section has aria-label', () => {
      render(<ProfileCard />);
      const timeSection = screen.getByTestId('test-user-time').closest('[aria-label]');
      expect(timeSection).toHaveAttribute('aria-label', 'Current time in milliseconds');
    });

    test('social sections have aria-label', () => {
      render(<ProfileCard />);
      const socialSection = screen.getByTestId('test-user-social-links').closest('[aria-label]');
      expect(socialSection).toHaveAttribute('aria-label', 'Social media links');
    });

    test('hobbies section has aria-label', () => {
      render(<ProfileCard />);
      const hobbiesSection = screen.getByTestId('test-user-hobbies').closest('[aria-label]');
      expect(hobbiesSection).toHaveAttribute('aria-label', 'User hobbies');
    });

    test('dislikes section has aria-label', () => {
      render(<ProfileCard />);
      const dislikesSection = screen.getByTestId('test-user-dislikes').closest('[aria-label]');
      expect(dislikesSection).toHaveAttribute('aria-label', 'User dislikes');
    });

    test('social links have aria-label', () => {
      render(<ProfileCard />);
      const twitterLink = screen.getByTestId('test-user-social-twitter');
      expect(twitterLink).toHaveAttribute('aria-label', 'Visit Twitter profile');
    });

    test('social links are keyboard focusable', () => {
      render(<ProfileCard />);
      const twitterLink = screen.getByTestId('test-user-social-twitter');
      expect(twitterLink.tagName).toBe('A');
      expect(twitterLink).toHaveAttribute('href');
    });

    test('lists have role attribute', () => {
      render(<ProfileCard />);
      const socialLinks = screen.getByTestId('test-user-social-links');
      expect(socialLinks).toHaveAttribute('role', 'list');
      
      const hobbies = screen.getByTestId('test-user-hobbies');
      expect(hobbies).toHaveAttribute('role', 'list');
      
      const dislikes = screen.getByTestId('test-user-dislikes');
      expect(dislikes).toHaveAttribute('role', 'list');
    });
  });

  describe('Semantic HTML', () => {
    test('card is wrapped in article element', () => {
      render(<ProfileCard />);
      const card = screen.getByTestId('test-profile-card');
      expect(card.tagName).toBe('ARTICLE');
    });

    test('name is inside a header element', () => {
      render(<ProfileCard />);
      const name = screen.getByTestId('test-user-name');
      expect(name.closest('header')).toBeInTheDocument();
    });

    test('name is an h2 element', () => {
      render(<ProfileCard />);
      const name = screen.getByTestId('test-user-name');
      expect(name.tagName).toBe('H2');
    });

    test('bio is a paragraph element', () => {
      render(<ProfileCard />);
      const bio = screen.getByTestId('test-user-bio');
      expect(bio.tagName).toBe('P');
    });

    test('avatar is inside a figure element', () => {
      render(<ProfileCard />);
      const avatar = screen.getByTestId('test-user-avatar');
      expect(avatar.closest('figure')).toBeInTheDocument();
    });

    test('social links are in a section element', () => {
      render(<ProfileCard />);
      const socialLinks = screen.getByTestId('test-user-social-links');
      expect(socialLinks.closest('section')).toBeInTheDocument();
    });

    test('hobbies are in a section element', () => {
      render(<ProfileCard />);
      const hobbies = screen.getByTestId('test-user-hobbies');
      expect(hobbies.closest('section')).toBeInTheDocument();
    });

    test('dislikes are in a section element', () => {
      render(<ProfileCard />);
      const dislikes = screen.getByTestId('test-user-dislikes');
      expect(dislikes.closest('section')).toBeInTheDocument();
    });
  });

  describe('Default Props', () => {
    test('renders with default props when none provided', () => {
      render(<ProfileCard />);
      
      expect(screen.getByTestId('test-user-name')).toHaveTextContent('Don kings Ize-iyamu');
      expect(screen.getByTestId('test-user-bio')).toBeInTheDocument();
      expect(screen.getByTestId('test-user-avatar')).toBeInTheDocument();
      expect(screen.getByTestId('test-user-social-links')).toBeInTheDocument();
      expect(screen.getByTestId('test-user-hobbies')).toBeInTheDocument();
      expect(screen.getByTestId('test-user-dislikes')).toBeInTheDocument();
    });
  });

  describe('Custom Props', () => {
    test('renders with custom name', () => {
      render(<ProfileCard name="Alice Johnson" />);
      expect(screen.getByTestId('test-user-name')).toHaveTextContent('Alice Johnson');
    });

    test('renders with custom bio', () => {
      render(<ProfileCard bio="Custom biography text" />);
      expect(screen.getByTestId('test-user-bio')).toHaveTextContent('Custom biography text');
    });

    test('renders with custom avatar URL', () => {
      render(<ProfileCard avatarUrl="https://custom-avatar.com/photo.jpg" />);
      expect(screen.getByTestId('test-user-avatar')).toHaveAttribute('src', 'https://custom-avatar.com/photo.jpg');
    });

    test('renders with custom social links', () => {
      const customLinks = [
        { network: 'mastodon', url: 'https://mastodon.social/@user', label: 'Mastodon' }
      ];
      render(<ProfileCard socialLinks={customLinks} />);
      
      expect(screen.getByTestId('test-user-social-mastodon')).toBeInTheDocument();
      expect(screen.getByTestId('test-user-social-mastodon')).toHaveAttribute('href', 'https://mastodon.social/@user');
    });

    test('renders with custom hobbies', () => {
      render(<ProfileCard hobbies={['Swimming', 'Painting']} />);
      expect(screen.getByText('Swimming')).toBeInTheDocument();
      expect(screen.getByText('Painting')).toBeInTheDocument();
    });

    test('renders with custom dislikes', () => {
      render(<ProfileCard dislikes={['Traffic', 'Noise']} />);
      expect(screen.getByText('Traffic')).toBeInTheDocument();
      expect(screen.getByText('Noise')).toBeInTheDocument();
    });
  });
});