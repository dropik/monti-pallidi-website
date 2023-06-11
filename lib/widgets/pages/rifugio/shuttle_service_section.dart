import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';

class ShuttleServiceSection extends StatelessWidget {
  const ShuttleServiceSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final textTheme = theme.textTheme.apply(
      displayColor: theme.colorScheme.onSurface,
      bodyColor: theme.colorScheme.onSurface,
    );
    final localization = AppLocalizations.of(context);

    return ConstraintedSection(
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 32, horizontal: 16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 0, 16, 32),
              child: Text(
                localization.shuttle_title,
                style: textTheme.displayMedium,
              ),
            ),
            Row(
              children: [
                Container(
                  width: 657,
                  height: 388,
                  clipBehavior: Clip.antiAlias,
                  decoration: const BoxDecoration(
                    borderRadius: BorderRadius.all(
                      Radius.circular(12),
                    ),
                  ),
                  child: Image.asset(
                    'images/shuttle.jpg',
                    fit: BoxFit.cover,
                  ),
                ),
                const SizedBox(width: 64),
                Expanded(
                  child: FractionallySizedBox(
                    alignment: Alignment.centerLeft,
                    widthFactor: 0.65,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        RichText(
                          text: TextSpan(
                            text: localization.shuttle_description_part_1,
                            style: textTheme.bodyLarge,
                            children: [
                              TextSpan(
                                text: 'Pian Frataces',
                                style: textTheme.bodyLarge
                                    ?.copyWith(fontWeight: FontWeight.bold),
                              ),
                              TextSpan(
                                text: localization.shuttle_description_part_2,
                                style: textTheme.bodyLarge,
                              ),
                              TextSpan(
                                text: 'Pecol',
                                style: textTheme.bodyLarge
                                    ?.copyWith(fontWeight: FontWeight.bold),
                              ),
                              TextSpan(
                                text: localization.shuttle_description_part_3,
                                style: textTheme.bodyLarge,
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: 16),
                        Column(
                          children: [
                            ListTile(
                              leading: const Icon(
                                Icons.circle,
                                size: 6,
                              ),
                              title: Text(
                                localization.shuttle_step_1,
                                style: textTheme.titleMedium,
                              ),
                            ),
                            ListTile(
                              leading: const Icon(
                                Icons.circle,
                                size: 6,
                              ),
                              title: Text(
                                localization.shuttle_step_2,
                                style: textTheme.titleMedium,
                              ),
                            ),
                            ListTile(
                              leading: const Icon(
                                Icons.circle,
                                size: 6,
                              ),
                              title: Row(
                                children: [
                                  Text(
                                    localization.shuttle_step_3,
                                    style: textTheme.titleMedium,
                                  ),
                                  const SizedBox(width: 4),
                                  Image.asset(
                                    'icons/ski.png',
                                    width: 24,
                                    height: 24,
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
