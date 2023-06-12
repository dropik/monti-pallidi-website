import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/utils.dart';
import 'package:monti_pallidi_website/widgets/pages/rifugio/adaptive_card_text.dart';

class RoomCard extends StatelessWidget {
  final String imagePath;
  final String? onImageText;
  final String headline;
  final String personsLine;
  final String description;
  final double imageScreenPercentage;
  final bool isMobile;

  const RoomCard({
    super.key,
    required this.imagePath,
    required this.headline,
    required this.personsLine,
    required this.description,
    required this.imageScreenPercentage,
    this.onImageText,
    this.isMobile = false,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final textTheme =
        theme.textTheme.apply(displayColor: colorScheme.onSurface);
    final imageHeight = min(MediaQuery.of(context).size.height,
            MediaQuery.of(context).size.width) *
        imageScreenPercentage;

    return Card(
      elevation: 0,
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            ConstrainedBox(
              constraints: BoxConstraints.expand(height: imageHeight),
              child: Card(
                margin: EdgeInsets.zero,
                clipBehavior: Clip.antiAlias,
                child: Stack(
                  alignment: Alignment.topRight,
                  fit: StackFit.passthrough,
                  children: [
                    Image.asset(
                      imagePath,
                      alignment: Alignment.bottomRight,
                      fit: BoxFit.cover,
                      height: imageHeight,
                    ),
                    if (onImageText != null) ...[
                      Column(
                        crossAxisAlignment: CrossAxisAlignment.end,
                        children: [
                          Padding(
                            padding: const EdgeInsets.all(16),
                            child: Text(
                              onImageText!,
                              style: textTheme.labelLarge?.copyWith(
                                color: colorScheme.onPrimary,
                              ),
                            ),
                          ),
                        ],
                      ),
                    ],
                  ],
                ),
              ),
            ),
            const SizedBox(height: 12),
            AdaptiveCardText(
              isMobile: isMobile,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          headline,
                          style: textTheme.headlineMedium,
                        ),
                        Text(
                          personsLine,
                          style: textTheme.labelLarge,
                        ),
                        Text(
                          description,
                          style: textTheme.bodyMedium,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 16),
                  IconButton.filled(
                    onPressed: () {
                      goToIperbooking(AppLocalizations.of(context).locale);
                    },
                    icon: const Icon(Icons.bookmark_outline),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
