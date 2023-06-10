import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/widgets/constrainted_section.dart';

class Footer extends StatelessWidget {
  const Footer({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final textTheme = theme.textTheme.apply(
      displayColor: colorScheme.onSurfaceVariant,
      bodyColor: colorScheme.onSurfaceVariant,
    );
    final localization = AppLocalizations.of(context);

    return Column(
      children: [
        SizedBox(
          width: double.infinity,
          child: DecoratedBox(
            decoration: BoxDecoration(
              color: colorScheme.surfaceVariant,
            ),
            child: ConstraintedSection(
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 32),
                    child: Text(
                      localization.footer_contacts_title,
                      style: textTheme.headlineLarge,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.symmetric(horizontal: 64),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.end,
                              children: [
                                TextButton(
                                  onPressed: () {},
                                  style: TextButton.styleFrom(
                                    fixedSize: const Size.fromHeight(40),
                                  ),
                                  child: const Row(
                                    children: [
                                      Icon(
                                        Icons.mail_outline,
                                        size: 16,
                                      ),
                                      SizedBox(width: 12),
                                      Text('rifugio@montipallidi.it')
                                    ],
                                  ),
                                ),
                                const SizedBox(width: 16),
                                TextButton(
                                  onPressed: () {},
                                  style: TextButton.styleFrom(
                                    fixedSize: const Size.fromHeight(40),
                                  ),
                                  child: const Row(
                                    children: [
                                      Icon(
                                        Icons.phone,
                                        size: 16,
                                      ),
                                      SizedBox(width: 12),
                                      Text('+39 0462 602288')
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ),
                        Image.asset(
                          'images/logo_dark.png',
                          width: 74,
                          height: 60,
                          fit: BoxFit.cover,
                        ),
                        Expanded(
                          child: Padding(
                            padding: const EdgeInsets.symmetric(horizontal: 64),
                            child: Text(
                              localization.address,
                              style: textTheme.labelLarge,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}
