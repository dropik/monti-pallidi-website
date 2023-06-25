import 'package:flutter/material.dart';

import 'package:go_router/go_router.dart';

import 'package:monti_pallidi_website/widgets/app_bar/activities_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/book_now_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/contact_us_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/home_button.dart';
import 'package:monti_pallidi_website/widgets/app_bar/language_select.dart';
import 'package:monti_pallidi_website/widgets/app_bar/rifugio_button.dart';

class MobileActions extends StatelessWidget {
  final GoRouterState state;
  final TabController tabController;
  final Function()? onActionClick;

  const MobileActions({
    super.key,
    required this.state,
    required this.tabController,
    this.onActionClick,
  });

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(16),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 400),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.end,
            children: [
              const HomeButton(),
              const SizedBox(height: 16),
              RifugioButton(
                state: state,
                onNavigationClick: () {
                  onActionClick?.call();
                  tabController.animateTo(0);
                },
              ),
              const SizedBox(height: 16),
              ActivitiesButton(
                state: state,
                onNavigationClick: () {
                  onActionClick?.call();
                  tabController.animateTo(1);
                },
              ),
              const SizedBox(height: 16),
              ContactUsButton(
                state: state,
                onNavigationClick: () {
                  onActionClick?.call();
                  tabController.animateTo(2);
                },
              ),
              const SizedBox(height: 16),
              LanguageSelect(onSelected: onActionClick),
              const SizedBox(height: 16),
              const BookNowButton(),
            ],
          ),
        ),
      ),
    );
  }
}
