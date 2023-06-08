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
    return Card(
      elevation: 0,
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Card(
                margin: EdgeInsets.zero,
                clipBehavior: Clip.antiAlias,
                child: Stack(
                  alignment: Alignment.topRight,
                  children: [
                    Image.asset(
                      imagePath,
                      alignment: Alignment.bottomCenter,
                    ),
                    if (onImageText != null) ...[
                      Padding(
                        padding: const EdgeInsets.all(16),
                        child: Text(
                          onImageText!,
                          style: Theme.of(context)
                              .textTheme
                              .labelLarge
                              ?.copyWith(
                                color: Theme.of(context).colorScheme.onPrimary,
                              ),
                        ),
                      ),
                    ],
                  ],
                )),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      headline,
                      style: Theme.of(context).textTheme.headlineMedium,
                    ),
                    Text(
                      personsLine,
                      style: Theme.of(context).textTheme.labelLarge,
                    ),
                    Text(
                      description,
                      style: Theme.of(context).textTheme.bodyMedium,
                    ),
                  ],
                ),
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
