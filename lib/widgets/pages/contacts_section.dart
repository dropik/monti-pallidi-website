import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';
import 'package:monti_pallidi_website/widgets/pages/constrainted_section.dart';
import 'package:monti_pallidi_website/utils.dart';

class ContactsSection extends StatelessWidget {
  const ContactsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final colorScheme = theme.colorScheme;
    final textTheme = theme.textTheme.apply(
      displayColor: colorScheme.onSurfaceVariant,
      bodyColor: colorScheme.onSurfaceVariant,
    );
    final localization = AppLocalizations.of(context);
    final isMobile = MediaQuery.of(context).isMobile;

    return SizedBox(
      width: double.infinity,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: colorScheme.surfaceVariant,
        ),
        child: ConstraintedSection(
          child: Column(
            children: [
              Padding(
                padding: !isMobile
                    ? const EdgeInsets.symmetric(vertical: 32)
                    : const EdgeInsets.fromLTRB(0, 32, 0, 16),
                child: Text(
                  localization.footer_contacts_title,
                  style: textTheme.headlineLarge,
                ),
              ),
              const SizedBox(height: 8),
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 16),
                child: _AdaptiveRow(
                  mobileBottomPadding: 16,
                  children: [
                    Expanded(
                      child: Padding(
                        padding: !isMobile
                            ? const EdgeInsets.symmetric(horizontal: 64)
                            : const EdgeInsets.symmetric(horizontal: 16),
                        child: _AdaptiveRow(
                          children: [
                            TextButton(
                              onPressed: () {
                                sendEmail(
                                  localization.subject_template,
                                  localization.body_template,
                                );
                              },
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
                            const SizedBox(width: 16, height: 8),
                            TextButton(
                              onPressed: () {
                                call();
                              },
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
                    const SizedBox(height: 16),
                    Image.asset(
                      'images/logo_dark.png',
                      width: !isMobile ? 74 : 173,
                      height: !isMobile ? 60 : 140,
                      fit: BoxFit.cover,
                    ),
                    const SizedBox(height: 16),
                    Expanded(
                      child: Padding(
                        padding: !isMobile
                            ? const EdgeInsets.symmetric(horizontal: 64)
                            : const EdgeInsets.symmetric(horizontal: 16),
                        child: SelectableText(
                          localization.address,
                          style: textTheme.labelLarge,
                          textAlign: TextAlign.center,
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
    );
  }
}

class _AdaptiveRow extends StatelessWidget {
  final List<Widget> children;
  final double mobileBottomPadding;

  const _AdaptiveRow({
    required this.children,
    this.mobileBottomPadding = 0,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;

    if (!isMobile) {
      return Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: children,
      );
    } else {
      return Padding(
        padding: EdgeInsets.only(bottom: mobileBottomPadding),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: children
              .map((e) => Row(
                    mainAxisSize: MainAxisSize.max,
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [e],
                  ))
              .toList(),
        ),
      );
    }
  }
}
