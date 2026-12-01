import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Team section of the landing page.
 * Shows the team members and the About-the-Team video embedded from YouTube.
 */
@Component({
  imports: [TranslatePipe],
  selector: 'app-team',
  styleUrl: './team.css',
  templateUrl: './team.html',
})
export class Team {
  private readonly sanitizer = inject(DomSanitizer);

  /**
   * YouTube embed URL of the About-the-Team video, marked as trusted so Angular allows it in the iframe.
   */
  readonly videoUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.youtube-nocookie.com/embed/hOdPidb9wbg' + '?autoplay=1&rel=0'
  );

  /**
   * True once the user presses play. The iframe is only loaded from that moment.
   */
  readonly isPlaying = signal(false);

  /**
   * Hides the cover and loads the YouTube player, which starts automatically.
   */
  playVideo() {
    this.isPlaying.set(true);
  }
}
