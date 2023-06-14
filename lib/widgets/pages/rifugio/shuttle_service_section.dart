import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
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
    final mediaQuery = MediaQuery.of(context);

    return ConstraintedSection(
      child: Padding(
        padding: !mediaQuery.isMobile
            ? const EdgeInsets.fromLTRB(0, 32, 0, 112)
            : const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Padding(
              padding: !mediaQuery.isMobile
                  ? const EdgeInsets.fromLTRB(16, 0, 16, 48)
                  : const EdgeInsets.only(bottom: 32),
              child: Text(
                localization.shuttle_title,
                style: textTheme.displayMedium,
              ),
            ),
            AdaptiveShuttleRow(
              children: [
                Container(
                  width: !mediaQuery.isMobile
                      ? min(
                          657,
                          mediaQuery.size.width * 0.4,
                        )
                      : double.infinity,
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
                const SizedBox(width: 64, height: 16),
                ConstrainedBox(
                  constraints: BoxConstraints(
                      maxWidth: !mediaQuery.isMobile
                          ? min(430, mediaQuery.size.width * 0.4)
                          : double.infinity),
                  child: SizedBox(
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
                              title: AdaptiveShuttleRow(
                                rowAlignment: MainAxisAlignment.start,
                                children: [
                                  Text(
                                    localization.shuttle_step_3,
                                    style: textTheme.titleMedium,
                                  ),
                                  const SizedBox(width: 4, height: 4),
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

class AdaptiveShuttleRow extends StatelessWidget {
  final List<Widget> children;
  final MainAxisAlignment rowAlignment;

  const AdaptiveShuttleRow({
    super.key,
    required this.children,
    this.rowAlignment = MainAxisAlignment.center,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;
    if (!isMobile) {
      return Row(
        mainAxisAlignment: rowAlignment,
        mainAxisSize: MainAxisSize.max,
        children: children,
      );
    } else {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: children,
      );
    }
  }
}
