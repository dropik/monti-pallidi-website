import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/widgets/utils.dart';

class RoomCard extends StatelessWidget {
  final String imagePath;
  final String? onImageText;
  final String headline;
  final String personsLine;
  final String description;

  const RoomCard({
    super.key,
    required this.imagePath,
    required this.headline,
    required this.personsLine,
    required this.description,
    this.onImageText,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final textTheme =
        theme.textTheme.apply(displayColor: colorScheme.onSurface);

    return Card(
      elevation: 0,
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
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
                    ),
                    if (onImageText != null) ...[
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
                  ],
                ),
              ),
            ),
            const SizedBox(height: 12),
            Row(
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
                const SizedBox(width: 8),
                IconButton.filled(
                  onPressed: () {
                    goToIperbooking(AppLocalizations.of(context).locale);
                  },
                  icon: const Icon(Icons.bookmark_outline),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
